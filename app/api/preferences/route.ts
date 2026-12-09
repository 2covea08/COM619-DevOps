import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import dbConnect from "@/lib/mongodb";
import { auth } from "@/lib/auth";
import User from "@/model/User";
import cloudinary from "@/lib/cloudinary";
import { DEFAULT_IMAGE_URL } from "@/lib/defaultImage";

type ProfileImageData = {
  url: string;
  publicId: string;
};

// export async function GET(request: NextRequest) {
//     try {
//         await dbConnect();

//         const session = await auth.api.getSession({headers: await headers()});
//         if (!session) {
//             return NextResponse.json({message: "Unauthorized"}, {status: 401})
//         }

//         const preferences  = await User.findOneAndUpdate(
//             { userId: session.user.id },
//             { $setOnInsert: { userId: session.user.id } },
//             { new: true, upsert: true, runValidators: true }
//         );

//         return NextResponse.json(preferences, {status: 200});
//     } catch (err) {
//         console.log(err)
//         return NextResponse.json({message: "Internal Server Error"}, {status: 500});
//     };
// };

export async function GET(request: NextRequest) {
    try {
        await dbConnect();

        const session = await auth.api.getSession({ headers: await headers() });
        if (!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        };

        const preferences = await User.findOne({ userId: session.user.id }).lean();

        return NextResponse.json(
            preferences ?? {
                darkmode: false,
                units: false,
                bio: "",
                image: { url: DEFAULT_IMAGE_URL, publicId: "" },
            },
            { status: 200 }
        );
    } catch (err) {
        console.error(err);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    };
};

// export async function PATCH(request: NextRequest) {
//     try {
//         await dbConnect();

//         const session = await auth.api.getSession({headers: await headers()});
//         if (!session) {
//             return NextResponse.json({message: "Unauthorized"}, {status: 401})
//         };

//         const data = await request.json();
//         const allowedFields = ["darkMode", "bio", "units", "image"]
//         const filtered = Object.fromEntries(
//             Object.entries(data).filter(([key]) => allowedFields.includes(key)));
//             if (Object.keys(filtered).length == 0) {
//                 return NextResponse.json({message: "No fields to update"}, {status: 400})
//             };
        
//         if (
//             filtered.darkMode !== undefined && typeof filtered.darkMode !== "boolean" ||
//             filtered.units !== undefined && typeof filtered.units !== "boolean" ||
//             filtered.bio !== undefined && typeof filtered.bio !== "string"
//         ) {
//             return NextResponse.json({message: "Invalid preference values"}, {status: 400})
//         } 
//         else if (filtered.image !== undefined) {
//             const image = filtered.image as imageData;
//             if (!image || typeof image.url !== "string" || typeof image.publicId !== "string") {
//                     return NextResponse.json({ message: "Invalid image information" }, { status: 400 });
//                 };
//         }

//         const preferences = await User.findOneAndUpdate(
//             {userId: session.user.id},
//             {$set: filtered},
//             { upsert: true, runValidators: true, new: true }
//         )

//         return NextResponse.json({message: "Preferences Updated"}, {status: 200});
// } catch (err) {
//     return NextResponse.json({message: "Internal Server Error", err}, {status: 500})
// }};

export async function PATCH(request: NextRequest) {
    try {
        await dbConnect();

        const session = await auth.api.getSession({ headers: await headers() });
        if(!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const data = await request.json();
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