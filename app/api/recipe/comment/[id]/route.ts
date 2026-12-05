import { NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb";
import { auth } from "@/lib/auth"
import mongoose from "mongoose";
import { headers } from "next/headers";
import Comment from "@/model/Comment";

interface RouteParams {
    params: Promise<{
        id: string;
    }>;
}

 export async function DELETE(request: NextRequest, { params } : RouteParams) {
    try {
        await dbConnect();

        const session = await auth.api.getSession({headers: await headers()})
        if (!session) {
            return NextResponse.json({message: "Unauthorized"}, {status: 401})
        }

        const { id } = await params
        if (!mongoose.isValidObjectId(id)) {
            return NextResponse.json({message: "Invalid Comment ID"}, {status: 404})
        }
        const check = await Comment.findOne({
            _id: id
        })
        if (check.userId != session.user.id) {
            return NextResponse.json({message: "Unable to delete comment: Unauthorized"}, {status: 401})
        }

        const comment = await Comment.deleteOne({
            _id: id,
            userId: new mongoose.Types.ObjectId(session.user.id)
        });
        if (comment.deletedCount === 0) {
            return NextResponse.json({message: "Comment not found"}, {status: 404})
        }

        return NextResponse.json({message: "Comment Deleted Successfully!", comment}, {status: 200})

    } catch (err) {
        console.log(err)
        return NextResponse.json({message: "Internal Server Error"}, {status: 500});
    }
} 

export async function PATCH(request: NextRequest, { params } : RouteParams) {
    try {
        await dbConnect();

        const session = await auth.api.getSession({headers: await headers()});
        if (!session) {
            return NextResponse.json({message: "Unauthorized"}, {status: 401})
        };

        const { id } = await params;
        if (!mongoose.isValidObjectId(id)) {
            return NextResponse.json({message: "Invalid Comment ID"}, {status: 404})
        };
        const data = await request.json();
        if (typeof data.comment != "string" || data.comment.length > 1000 || !data.comment.trim()) {
            return NextResponse.json({message: "Invalid Comment"}, {status: 400})
        };
        const check = await Comment.findOne({
            _id: id
        });
        if (check.userId != session.user.id) {
            return NextResponse.json({message: "Unable to delete comment: Unauthorized"}, {status: 401})
        };

        const comment = await Comment.updateOne({
            _id: id,
            userId: new mongoose.Types.ObjectId(session.user.id)
        },
        {
            $set: {
                comment: data.comment
            }
        });
        if (comment.matchedCount === 0) {
            return NextResponse.json({message: "Comment not found"}, {status: 404})
        }

        return NextResponse.json({message: "Comment updated successfully!"}, {status: 200});
    } catch (err) {
        console.log(err)
        return NextResponse.json({message: "Internal server error"}, {status: 500});
    }
}