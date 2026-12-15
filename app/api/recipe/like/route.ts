import Recipe from "@/model/Recipe";
import mongoose from "mongoose";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import dbConnect from "@/lib/mongodb";
import { likeLimit } from "@/lib/ratelimit";

export async function POST(request: NextRequest) {
    try {
        await dbConnect();
        const session = await auth.api.getSession({headers: await headers()});
        if (!session) {
            return NextResponse.json({message: "Unauthorized"}, {status: 401});
        };
        const userId = session.user.id;

        const ratelimit = await likeLimit.limit(userId);
                if (!ratelimit.success) {
                    return NextResponse.json({message: "Too many requests, try again later.."}, 
                        {status: 429, headers: {'X-RateLimit-Limit': ratelimit.limit.toString(), 'X-RateLimit-Remaining': ratelimit.remaining.toString()}})
                }

        const data = await request.json()
        if (!data.rcpId || !mongoose.isValidObjectId(data.rcpId)) {
            return NextResponse.json({message: "Invalid or missing rcpId"}, {status: 400})
        };

        let liked;
        const unlike = await Recipe.updateOne(
            { _id: data.rcpId, likes: userId },
            { $pull: {likes: userId}}
        );
        liked = false;
        if (unlike.modifiedCount == 0) {
            const recipe = await Recipe.updateOne(
                {_id: data.rcpId},
                {$addToSet: {likes: userId}}
            );
            if (recipe.modifiedCount == 0) {
                return NextResponse.json({message: "Recipe not found"}, {status: 404})
            }
            liked = true;
        }

        const likedCount = await Recipe.findById(data.rcpId).select("likes");
        return NextResponse.json({liked, likeCount: likedCount?.likes.length ?? 0});

    } catch (err) {
        console.log(err)
        return NextResponse.json({message: "Internal Server Error"}, {status: 500})
    };
};