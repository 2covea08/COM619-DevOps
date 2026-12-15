import { NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb";
import Recipe from "@/model/Recipe";


export async function GET(request: NextRequest) {
    try {
        await dbConnect()

        const query = request.nextUrl.searchParams.get("query")?.trim()
        if (!query) {
            return NextResponse.json(
                { message: "Please provide a search query" },
                { status:400 }
            )
        }

        const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

        const result = await Recipe.find({ rcpName: new RegExp(escaped, "i") })
        if (result.length === 0) {
            return NextResponse.json({ message: "No results" }, {status: 404 })
        }

        return NextResponse.json(result)
    } catch (error) {
        console.error("Recipe search filed: ", error)
        return NextResponse.json(
            { message: "Failed to perform search" },
            { status: 500 }
        )
    }
}