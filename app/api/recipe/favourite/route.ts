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
        if (!recipe || !mongoose.isValidObjectId(recipe)) {
            return NextResponse.json({ message: "Invalid recipe ID" }, { status: 400 })
        }
        const rcpExists = await Recipe.exists({
            _id: recipe
        });
        
        if (!rcpExists) {
            return NextResponse.json({message: "Recipe not found"}, {status: 404});
        }

        await Favourite.updateOne(
            { userId: session.user.id, rcpId: recipe },
            { $setOnInsert: { userId: new mongoose.Types.ObjectId(session.user.id), rcpId: recipe } },
            { upsert: true }
        )

        return NextResponse.json({message: "Recipe favourited successfully!"}, {status: 201});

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

export async function DELETE(request: NextRequest) {
    try {
        await dbConnect()

        const session = await auth.api.getSession({ headers: await headers() })
        if (!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const { rcpId } = await request.json()
        if (!rcpId || !mongoose.isValidObjectId(rcpId)) {
            return NextResponse.json({ message: "Invalid recipe ID" }, { status: 400 })
        }

        const result = await Favourite.deleteOne({
            userId: session.user.id,
            rcpId: rcpId
        })

        if (result.deletedCount === 0) {
            return NextResponse.json({ message: "Favourite not found" }, { status: 404 })
        }

        return NextResponse.json({ message: "Recipe unfavourited" })
    } catch (err) {
        console.log(err)
        return NextResponse.json({ message: "Internal server error" }, { status: 500 })
    }
}