import { NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb";
import Recipe from "@/model/Recipe";


export async function GET(request: NextRequest) {
    try {
        await dbConnect();

        const params = request.nextUrl.searchParams;
        if (!params) {
            return NextResponse.json({message: "Please provide a search query"}, {status: 404});
        }
        const query = params.get('query');
        
        const result = await Recipe.find({ rcpName: new RegExp(query!, "i") });
        if (result.length == 0) {
            return NextResponse.json({error: "No results"}, {status: 404});
        } else {
            return NextResponse.json(result);
        } 

    }
    catch (error) {
        alert("Failed to perform search")
    }
}