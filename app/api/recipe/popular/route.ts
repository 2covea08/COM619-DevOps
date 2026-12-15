import dbConnect from "@/lib/mongodb";
import Recipe from "@/model/Recipe";
import { NextResponse, NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    try {
        const quantity = Number(request.nextUrl.searchParams.get("qty"));
        if (!Number.isInteger(quantity) || quantity <= 0) {
            return NextResponse.json({ message: "Invalid input" }, { status: 400 });
        }

        await dbConnect();

        const popular = await Recipe.aggregate([
            { $match: { private: { $ne: true } } },
            { $addFields: { likeCount: { $size: { $ifNull: ["$likes", []] } } } },
            { $sort: { likeCount: -1, createdAt: -1 } },
            { $limit: quantity },
            { $project: { userId: 0, likes: 0, likeCount: 0, "image.publicId": 0 } },
        ]);

        return NextResponse.json(popular);
    } catch (err) {
        console.log(err);
        return NextResponse.json({ message: "Server error" }, { status: 500 });
    }
}