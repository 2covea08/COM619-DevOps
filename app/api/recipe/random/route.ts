import { NextResponse, connection } from "next/server"
import dbConnect from "@/lib/mongodb"
import Recipe from "@/model/Recipe"

export async function GET() {
    await connection()
    try {
        await dbConnect()
        const recipes = await Recipe.aggregate([{ $sample: { size: 3 } }])
        return NextResponse.json(recipes)
    } catch (error) {
        console.error
        return NextResponse.json({ error: "Failed to fetch recipes." }, { status: 500 })
    }
}