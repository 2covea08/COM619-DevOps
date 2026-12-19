import { NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb";
import User from '@/model/User';
import mongoose from "mongoose";
import { headers } from 'next/headers';
import { profileLimit } from "@/lib/ratelimit";
import Recipe from "@/model/Recipe";

export async function GET(request: NextRequest) {
    try{
        await dbConnect();

        const db = mongoose.connection.db;
        if (!db) {
            return NextResponse.json({message: "Internal Server Error"}, {status: 500})
        }
        const headerList = await headers()
        const ip = headerList.get("x-forwarded-for")
        if (!ip) {
            return NextResponse.json({message: "Internal Server Error"}, {status: 500})
        }
        const ratelimit = await profileLimit.limit(ip);
        if (!ratelimit.success) {
            return NextResponse.json({message: "Too many requests, try again later.."}, 
                {status: 429, headers: {'X-RateLimit-Limit': ratelimit.limit.toString(), 'X-RateLimit-Remaining': ratelimit.remaining.toString()}})
            };

        const params = request.nextUrl.searchParams.get('userId');
        if(!params) {
            return NextResponse.json({message: "No user Id specified"}, {status: 404})
        } else if (!mongoose.isValidObjectId(params)) {
            return NextResponse.json({message: "Invalid User ID"}, {status: 404})
        };

        const user = await db.collection("user").findOne(
            {_id: new mongoose.Types.ObjectId(params)}, 
            {projection: { name: 1, displayUsername: 1, createdAt: 1 }})
        if (!user) {
            return NextResponse.json({message: "No user found"}, {status: 404})
        }
        const extra = await User.findOne({ userId: params }).select("bio image -_id")
        const recipe = await Recipe.find({userId: user._id, private: { $ne: true }})

        return NextResponse.json({user, extra, recipe}, {status: 200})
    } catch (err) {
        console.log(err)
        return NextResponse.json({message: "Internal Server Error"}, {status: 500})
    }
}