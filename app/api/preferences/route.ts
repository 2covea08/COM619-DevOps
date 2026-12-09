import { NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb";
import { auth } from "@/lib/auth"
import mongoose from "mongoose";
import { headers } from "next/headers";
import User from "@/model/User";

type imageData = {
  url: string;
  publicId: string;
};

export async function GET(request: NextRequest) {
    try {
        await dbConnect();

        const session = await auth.api.getSession({headers: await headers()});
        if (!session) {
            return NextResponse.json({message: "Unauthorized"}, {status: 401})
        }

        const preferences  = await User.findOneAndUpdate(
            { userId: session.user.id },
            { $setOnInsert: { userId: session.user.id } },
            { new: true, upsert: true, runValidators: true }
        );

        return NextResponse.json(preferences, {status: 200});
    } catch (err) {
        console.log(err)
        return NextResponse.json({message: "Internal Server Error"}, {status: 500});
    };
};

export async function PATCH(request: NextRequest) {
    try {
        await dbConnect();

        const session = await auth.api.getSession({headers: await headers()});
        if (!session) {
            return NextResponse.json({message: "Unauthorized"}, {status: 401})
        };

        const data = await request.json();
        const allowedFields = ["darkMode", "bio", "units", "image"]
        const filtered = Object.fromEntries(
            Object.entries(data).filter(([key]) => allowedFields.includes(key)));
            if (Object.keys(filtered).length == 0) {
                return NextResponse.json({message: "No fields to update"}, {status: 400})
            };
        
        if (
            filtered.darkMode !== undefined && typeof filtered.darkMode !== "boolean" ||
            filtered.units !== undefined && typeof filtered.units !== "boolean" ||
            filtered.bio !== undefined && typeof filtered.bio !== "string"
        ) {
            return NextResponse.json({message: "Invalid preference values"}, {status: 400})
        } 
        else if (filtered.image !== undefined) {
            const image = filtered.image as imageData;
            if (!image || typeof image.url !== "string" || typeof image.publicId !== "string") {
                    return NextResponse.json({ message: "Invalid image information" }, { status: 400 });
                };
        }

        const preferences = await User.findOneAndUpdate(
            {userId: session.user.id},
            {$set: filtered},
            { upsert: true, runValidators: true, new: true }
        )

        return NextResponse.json({message: "Preferences Updated"}, {status: 200});
} catch (err) {
    return NextResponse.json({message: "Internal Server Error", err}, {status: 500})
}};
