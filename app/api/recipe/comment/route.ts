import { NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb";
import { auth } from "@/lib/auth"
import mongoose from "mongoose";
import { headers } from "next/headers";
import Comment from "@/model/Comment";
import Recipe from "@/model/Recipe";
import { commentLimit } from "@/lib/ratelimit";

export async function POST(request: NextRequest) {
    try {
        const session = await auth.api.getSession({headers: await headers()});
        if (!session) {
            return NextResponse.json({message: "Unauthorized"}, {status: 401})
        };

        const ratelimit = await commentLimit.limit(session.user.id);
        if (!ratelimit.success) {
            return NextResponse.json({message: "Too many requests, try again later.."}, 
                {status: 429, headers: {'X-RateLimit-Limit': ratelimit.limit.toString(), 'X-RateLimit-Remaining': ratelimit.remaining.toString()}})
        }
        
        await dbConnect();

        const data = await request.json();
        const recipe = data.rcpId;
        const rcpExists = await Recipe.exists({
            _id: recipe
        });
        if (!rcpExists) {
            return NextResponse.json({message: "Recipe does not exist"}, {status: 404})
        };
        if (typeof data.comment != "string" || data.comment.length > 1000) {
            return NextResponse.json({message: "Invalid Comment"}, {status: 400})
        };

        const comment = await Comment.create({
            userId: new mongoose.Types.ObjectId(session.user.id),
            rcpId: recipe,
            comment: data.comment
        });

        return NextResponse.json({message: "Comment sent"}, {status: 200})
    } catch (err) {
        console.log(err)
        return NextResponse.json({message: "Internal Server Error"}, {status: 500});
    }
}

export async function GET(request: NextRequest) {
    try {
        await dbConnect();

        const params = request.nextUrl.searchParams.get('recipe');
        if (!params) {
            return NextResponse.json({message: "Please provide a recipe"}, {status: 404});
        };


        const result = await Comment.find({ rcpId: params });
        if (result.length == 0) {
            return NextResponse.json({message: "No comments"}, {status: 404})
        } else {
            return NextResponse.json(result)
        };

    } catch (error) {
        console.log("Failed to find comments")
        return NextResponse.json({message: "Failed to find comments"}, {status: 500})
    };
}