import dbConnect from "@/lib/mongodb";
import Recipe from "@/model/Recipe";
import mongoose from "mongoose";
import { NextResponse, NextRequest } from "next/server";
import Step from "@/model/Steps";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        if (!mongoose.isValidObjectId(id)) {
            return NextResponse.json({ message: "Invalid recipe ID" }, { status: 400 })
        }

        await dbConnect()

        const recipe = await Recipe.findOne({ _id: id, private: {$ne: true} }).select("-image.publicId").lean()

        if (!recipe) {
            return NextResponse.json({ message: "Recipe not found" }, { status: 404 })
        }

        const steps = await Step.find({ rcpId: id }).sort({ stepNum: 1 }).lean()

        const ownerId = String(recipe.userId ?? "")
        const author = mongoose.isValidObjectId(ownerId)
            ? await mongoose.connection.db?.collection("user").findOne(
                { _id: new mongoose.Types.ObjectId(ownerId) },
                { projection: { name: 1, displayUsername: 1 } }
            )
            : null

        return NextResponse.json({
            ...recipe,
            userId: author ? ownerId : undefined, // NEW
            authorName: author?.displayUsername || author?.name || "Student cook", // NEW
            likes: recipe.likes?.length ?? 0,
            steps: steps.map((s) => String(s.instruction ?? ""))
        })
    } catch (err) {
        console.log(err)
        return NextResponse.json({ message: "Server error" }, { status: 500 })
    }
}