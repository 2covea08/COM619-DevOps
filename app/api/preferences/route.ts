import { NextRequest, NextResponse } from "next/server";
import { APIError } from "better-auth/api";
import { headers } from "next/headers";
import dbConnect from "@/lib/mongodb";
import { auth } from "@/lib/auth";
import User from "@/model/User";
import cloudinary from "@/lib/cloudinary";
import { DEFAULT_IMAGE_URL } from "@/lib/defaultImage";

function accountFields(user: { name: string, email: string, displayUsername?: string | null }) {
    return { displayUsername: user.displayUsername ?? "", name: user.name, email: user.email }
}

type ProfileImageData = {
  url: string;
  publicId: string;
};

export async function GET(request: NextRequest) {
    try {
        await dbConnect();

        const session = await auth.api.getSession({ headers: await headers(), query: { disableCookieCache: true } });
        if (!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        };

        const preferences = await User.findOne({ userId: session.user.id }).lean();

        return NextResponse.json(
            {
                ...preferences ?? {
                    darkMode: false,
                    units: false,
                    bio: "",
                    image: { url: DEFAULT_IMAGE_URL, publicId: "" },
                },
                ...accountFields(session.user),
            },
            { status: 200 }
        );
    } catch (err) {
        console.error(err);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    };
};

export async function PATCH(request: NextRequest) {
    try {
        await dbConnect();

        const session = await auth.api.getSession({ headers: await headers() });
        if(!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const data = await request.json();
        if ("displayUsername" in data) {
            return updateDisplayName(data.displayUsername);
        }
        const allowedFields = ["darkMode", "bio", "units", "image"];
        const filtered: Record<string, unknown> = Object.fromEntries(
            Object.entries(data).filter(([key]) => allowedFields.includes(key))
        );

        if (Object.keys(filtered).length === 0) {
            return NextResponse.json({ message: "No fields to update" }, { status: 400 });
        };
        if ("darkMode" in filtered && typeof filtered.darkMode !== "boolean") {
            return NextResponse.json({ message: "Invalid dark mode value" }, { status: 400 });
        };
        if ("units" in filtered && typeof filtered.units !== "boolean") {
            return NextResponse.json({ message: "Invalid units value" }, { status: 400 });
        };
        if(filtered.bio !== undefined) {
            if(typeof filtered.bio !== "string" || filtered.bio.length > 200) {
                return NextResponse.json({ message: "Bio must be no longer than 200 characters" }, { status: 400 });
            };
        };

        if(filtered.image !== undefined) {
            if(filtered.image === null) {
                filtered.image = { url: DEFAULT_IMAGE_URL, publicId: "" };
            } else {
                const image = filtered.image as Partial<ProfileImageData>;
                const ownFolder = `student-bites/profile/${session.user.id}/`;
                if(
                    typeof image.url !== "string" ||
                    typeof image.publicId !== "string" ||
                    !image.url.startsWith("https://res.cloudinary.com/") ||
                    !image.publicId.startsWith(ownFolder)
                ) {
                    return NextResponse.json({ message: "Invalid image information" }, { status: 400 });
                }
                filtered.image = { url: image.url, publicId: image.publicId };
            };
        };

        const previous = filtered.image
            ? await User.findOne({ userId: session.user.id }).select("image").lean()
            : null;
        
        const preferences = await User.findOneAndUpdate(
            { userId: session.user.id },
            { $set: filtered },
            { upsert: true, runValidators: true, new: true }
        );

        const oldId = previous?.image?.publicId;
        if(oldId && oldId !== preferences.image?.publicId) {
            cloudinary.uploader.destroy(oldId).catch(console.error);
        };

        return NextResponse.json(preferences, { status: 200 });
    } catch(err) {
        console.error(err);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    };
};

async function updateDisplayName(value: unknown) {
    const displayUsername = typeof value === "string" ? value.trim() : "";
    if (!displayUsername || displayUsername.length > 30) {
        return NextResponse.json({ message: "Name must be no longet than 30 characters" }, { status: 400 })
    }

    const requestHeaders = await headers()
    let cookies: string[]

    try {
        const result = await auth.api.updateUser({
            body: { displayUsername },
            headers: requestHeaders,
            returnHeaders: true
        })
        cookies = result.headers.getSetCookie()
    } catch (err) {
        if (err instanceof APIError) {
            return NextResponse.json({ message: err.body?.message ?? "Could not update name" }, { status: err.statusCode })
        }
        throw err;
    }

    const fresh = await auth.api.getSession({ headers: requestHeaders, query: {disableCookieCache: true }})
    if (!fresh) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const response = NextResponse.json(accountFields(fresh.user), { status: 200 })
    for (const cookie of cookies) response.headers.append("Set-Cookie", cookie)
        return response
}
