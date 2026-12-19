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
        if (!mongoose.isValidObjectId(recipe) || !(await Recipe.exists({ _id: recipe }))) {
            return NextResponse.json({message: "Recipe does not exist"}, {status: 404})
        };
        if (typeof data.comment != "string" || data.comment.length > 1000 || !data.comment.trim()) {
            return NextResponse.json({message: "Invalid Comment"}, {status: 400})
        };

        await Comment.create({
            userId: new mongoose.Types.ObjectId(session.user.id),
            userName: session.user.name || "Anonymous",
            rcpId: recipe,
            comment: data.comment
        });

        return NextResponse.json({message: "Comment sent"}, {status: 201})
    } catch (err) {
        console.log(err)
        return NextResponse.json({message: "Internal Server Error"}, {status: 500});
    }
}

export async function GET(request: NextRequest) {
    try {
        await dbConnect();

        const recipe = request.nextUrl.searchParams.get('recipe');
        if (!recipe || !mongoose.isValidObjectId(recipe)) {
            return NextResponse.json({message: "Please provide a valid recipe"}, {status: 400});
        };

        const session = await auth.api.getSession({headers: await headers()});
        const comments = await Comment.find({ rcpId: recipe }).sort({ createdAt: -1 });

        return NextResponse.json(comments.map((c) => ({
            _id: String(c._id),
            userName: c.userName ?? "Anonymous",
            comment: c.comment,
            createdAt: c.createdAt,
            isOwner: session ? String(c.userId) === session.user.id : false
        })));

    } catch (error) {
        console.log("Failed to find comments", error)
        return NextResponse.json({message: "Failed to find comments"}, {status: 500})
    };
}