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

        const session = await auth.api.getSession({headers: await headers()});
        if (!session) {
            return NextResponse.json({message: "Unauthorized"}, {status: 401})
        };
        
        const data = await request.json();

        if (!data.steps) {
            return NextResponse.json({message: "Invalid step information"}, {status: 400})
        } ;

        let confirm: InstanceType<typeof Recipe>;

        try {
            const recipeData = new Recipe({
            userId: new mongoose.Types.ObjectId(session.user.id),
            rcpName: data.rcpName,
            rcpDesc: data.rcpDesc,
            vegetarian: data.vegetarian! || false,
            vegan: data.vegan! || false,
            halal: data.halal! || false,
            glutenFree: data.glutenFree! || false,
            dairyFree: data.dairyFree! || false,
            prepTime: data.prepTime! || 0,
            cookTime: data.cookTime! || 0,
            servings: data.servings! || 1,
            allergens: data.allergens! || "No allergens specified",
            ingredients: data.ingredients,
            private: data.private! || false
        });

        await recipeData.validate();

        confirm = await recipeData.save();
        } catch (err) {
            if (err instanceof mongoose.Error.ValidationError) {
                return NextResponse.json({message: "Invalid Recipe Data"}, {status: 400})
            }
        };

        const recipeSteps = data.steps.map((step: {
            stepNum: number,
            instruction: string 
        }) => ({
            rcpId: confirm._id,
            stepNum: step.stepNum,
            instruction: step.instruction
        }));

        await Step.insertMany(recipeSteps);

        return NextResponse.json({message: "Recipe created successfully!"}, {status: 200});
    } catch (error) {
        return NextResponse.json({message: {error}})
    };
};

export async function GET(request: NextRequest) {
    try{
        await dbConnect();

        const params = request.nextUrl.searchParams.get('rcpId');
        if(!params) {
            return NextResponse.json({message: "No recipe specified"}, {status: 404})
        } else if (!mongoose.isValidObjectId(params)) {
            return NextResponse.json({message: "Invalid Recipe ID"})
        };

        const result = await Recipe.findOne({ _id: params });
        if (result.length === 0) {
            return NextResponse.json({message: "No recipe with that ID"}, {status: 404})
        };

        return NextResponse.json({result});
    } catch (err) {
        return NextResponse.json({message: "Internal Server Error"}, {status: 500})
    };
};