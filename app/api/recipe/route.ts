import { NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb";
import Recipe from "@/model/Recipe";

export async function POST(request: NextRequest) {
    try {
        await dbConnect();
        
        const data = await request.json()
        const recipe = await Recipe.create(data)

        return NextResponse.json({message: "Recipe created successfully!"}, {status: 200})
    } catch (error) {
        return NextResponse.json({message: error})
    }
}

export async function GET(request: NextRequest) {}