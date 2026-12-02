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
        const query = params.get('query')
        if (!query) {
            return NextResponse.json({message: "Please provide a search query"}, {status: 404});
        };

        const search: any = {
            rcpName: new RegExp(query, "i")
        };

        const filters = ["vegan", "glutenFree", "vegetarian", "halal", "dairyFree"];

        filters.forEach((filter) => {
            const value = params.get(filter);

            if (value !== null) {
                search[filter] = value == "true";
            }});
        
        const result = await Recipe.find(search);
        if (result.length == 0) {
            return NextResponse.json({error: "No results"}, {status: 404});
        } else {
            return NextResponse.json(result);
        } 

    }
    catch (error) {
        return NextResponse.json({message: "Internal Server Error", error}, {status: 500})
    }
}