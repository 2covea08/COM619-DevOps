import { NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb";
import Recipe from "@/model/Recipe";
import Step from "@/model/Steps";   
import { auth } from "@/lib/auth"
import mongoose from "mongoose";
import { headers } from "next/headers";

export async function POST(request: NextRequest) {
    try {
        await dbConnect();

        const session = await auth.api.getSession({headers: await headers()})
        if (!session) {
            return NextResponse.json({message: "Unauthorized"}, {status: 401})
        }
        
        const data = await request.json()

        const recipe = await Recipe.create({
            userId: new mongoose.Types.ObjectId(session.user.id),
            rcpName: data.rcpName,
            rcpDesc: data.rcpDesc,
            ingredients: data.ingredients
        })

        const recipeSteps = data.steps.map((step: {
            stepNum: number,
            instruction: string 
        }) => ({
            rcpId: recipe._id,
            stepNum: step.stepNum,
            instruction: step.instruction
        }));

        await Step.insertMany(recipeSteps)

        return NextResponse.json({message: "Recipe created successfully!"}, {status: 200})
    } catch (error) {
        return NextResponse.json({message: {error}})
    }
}

export async function GET(request: NextRequest) {}