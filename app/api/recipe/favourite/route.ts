import { auth } from "@/lib/auth";
import dbConnect from "@/lib/mongodb";
import Favourite from "@/model/Favourite";
import Recipe from "@/model/Recipe";
import mongoose from "mongoose";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        await dbConnect();

        const session = await auth.api.getSession({headers: await headers()});
        if (!session) {
            return NextResponse.json({message: "Unauthorized"}, {status: 401});
        };

        const data = await request.json();
        const recipe = data.rcpId;
        const rcpExists = await Recipe.exists({
            _id: recipe
        });
        
        if (!rcpExists) {
            return NextResponse.json({message: "Recipe not found"}, {status: 404});
        }

        const check = await Favourite.findOne({
            userId: session.user.id,
            rcpId: recipe
        });

        if (check) {
            await Favourite.deleteOne({
                _id: check._id
            });

            return NextResponse.json({message: "Recipe unfavourited", })
        } else {
            await Favourite.create({
            userId: new mongoose.Types.ObjectId(session.user.id),
            rcpId: recipe
            });

            return NextResponse.json({message: "Recipe favourited successfully!"}, {status: 201});
        }

    } catch (err) {
        console.log(err)
        return NextResponse.json({message: "Internal Server Error"}, {status: 500});
    }
}

export async function GET() {
    try {
        await dbConnect();

        const session = await auth.api.getSession({headers: await headers()});
        if (!session) {
            return NextResponse.json({message: "Unauthorized"}, {status: 401})
        };

        const favourites = await Favourite.find({
            userId: session.user.id
        }).populate("rcpId")

        const recipes = favourites.map(fav => fav.rcpId)
        return NextResponse.json(recipes)
    } catch (err) {
        console.log(err)
        return NextResponse.json({message: "Internal Server Error"}, {status: 500});
    }
}