import dbConnect from "@/lib/mongodb";
import Recipe from "@/model/Recipe"
import { NextResponse, NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
    try{
        await dbConnect();

        const quantity = Number(request.nextUrl.searchParams.get('qty'));
        if (!Number.isInteger(quantity) || quantity <= 0) {
            return NextResponse.json({message: "Invalid input"}, {status: 404})
        };
        

        const popular = await Recipe.find().sort({"likes":-1}).limit(quantity)
        if(popular.length == 0) {
            return NextResponse.json({message: "Invalid Request"}, {status: 404})
        }

        return NextResponse.json(popular)
    }catch(err) {
        console.log(err)
    }
}