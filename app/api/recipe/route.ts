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
        } else if (!data.rcpName || !data.ingredients || !data.image) {
            return NextResponse.json({message: "Missing recipe information required"}, {status: 400})
        } else if (
            !data.image ||
            typeof data.image.url !== "string" ||
            typeof data.image.publicId !== "string" ||
            !data.image.url.trim() ||
            !data.image.publicId.trim()) {
                return NextResponse.json({ message: "Invalid image information" }, { status: 400 });
            };

        let confirm: InstanceType<typeof Recipe>;

        try {
            const recipeData = new Recipe({
            userId: new mongoose.Types.ObjectId(session.user.id),
            rcpName: data.rcpName,
            rcpDesc: data.rcpDesc,
            image: {
                url: data.image.url,
                publicId: data.image.publicId
            },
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
                return NextResponse.json({message: "Invalid Recipe Data", err}, {status: 400})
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

        return NextResponse.json({message: "Recipe created successfully!", rcpId: confirm._id.toString() }, {status: 200});
    } catch (error) {
        return NextResponse.json({message: {error}})
    };
};

export async function GET(request: NextRequest) {
    try{
        await dbConnect();
        const session = await auth.api.getSession({headers: await headers()})

        const params = request.nextUrl.searchParams
        const rcpId = params.get("rcpId")
        const userId = params.get("userId")

        if((!rcpId && !userId) || (rcpId && userId)) {
            return NextResponse.json({message: "Please specify either a rcpId or userId"}, {status: 400})
        };

        switch (true) {
            case !!rcpId: {
                if (!mongoose.isValidObjectId(rcpId)) {
                    return NextResponse.json({message: "Invalid Recipe ID"}, {status: 404})
                }
                const result = await Recipe.findOne({ _id: rcpId});
                if (!result) {
                    return NextResponse.json({message: "No recipe with that ID"}, {status: 404})
                } else if (session?.user.id != result.userId.toString() && result.private == true) {
                    return NextResponse.json({message: "Recipe is private"}, {status: 400})
                }
                const steps = await Step.find({ rcpId: result._id })
                return NextResponse.json({result, steps});  
            };
            case !!userId: {
                if (!mongoose.isValidObjectId(userId)) {
                    return NextResponse.json({message: "Invalid User ID"}, {status: 404})
                }
                const result = await Recipe.find({ 
                    userId: userId,
                    $or: [
                        { private: { $ne: true }},
                        { userId: session?.user.id }
                    ]
                 })
                if (result.length == 0) {
                    return NextResponse.json({message: "No recipes with that userId"}, {status: 404})
                }
                return NextResponse.json({result})
            }
        }  
    } catch (err) {
        return NextResponse.json({message: "Internal Server Error"}, {status: 500})
    };
};

export async function DELETE(request: NextRequest) {
    try {
        await dbConnect();

        const params = request.nextUrl.searchParams
        const rcpId = params.get("rcpId")
        const userId = params.get("userId")
        const session = await auth.api.getSession({headers: await headers()})

        if((!rcpId && !userId) || (rcpId && userId)) {
            return NextResponse.json({message: "Please specify either a rcpId or userId"}, {status: 400})
        };

        switch (true) {
            case !!rcpId: {
                if (!mongoose.isValidObjectId(rcpId)) {
                    return NextResponse.json({message: "Invalid Recipe ID"}, {status: 404})
                }
                const result = await Recipe.findOne({ _id: rcpId });
                if (!result) {
                    return NextResponse.json({message: "No recipe with that ID"}, {status: 404})
                } else if (session?.user.id != result.userId.toString() && result.private == true) {
                    return NextResponse.json({message: "Recipe is private"}, {status: 400})
                }
                const steps = await Step.find({ rcpId: result._id })
                return NextResponse.json({result, steps}); 
            }

            case !!userId: {
                if (!mongoose.isValidObjectId(userId)) {
                    return NextResponse.json({message: "Invalid User ID"}, {status: 404})
                }
                const result = await Recipe.find({ 
                    userId: userId,
                    $or: [
                        { private: { $ne: true }},
                        { userId: session?.user.id }
                    ]
                 })
                if (result.length == 0) {
                    return NextResponse.json({message: "No recipes with that userId"}, {status: 404})
                }
                return NextResponse.json({result})
            }
        }          
    } catch (err) {
        return NextResponse.json({message: "Internal Server Error"}, {status: 500})
    };
};

export async function PATCH(request: NextRequest) {
    try {
        await dbConnect();

        const session = await auth.api.getSession({headers: await headers()});
        if (!session) {
            return NextResponse.json({message: "Unauthorized"}, {status: 401})
        };

        const data = await request.json();
        const { rcpId, ...updates } = data
        
        if (!rcpId || !mongoose.isValidObjectId(rcpId)) {
            return NextResponse.json(
                { message: "Invalid Recipe ID" },
                { status: 400 }
            );
        }

        const allowedFields = ["rcpName", "rcpDesc", "vegetarian", "vegan", "halal", "glutenFree", "dairyFree", "prepTime", "cookTime", "servings", "allergens", "ingredients","private", "image"];

        const filtered = Object.fromEntries(
            Object.entries(updates).filter(([key]) => allowedFields.includes(key)));
        if (Object.keys(filtered).length == 0) {
            return NextResponse.json({message: "No fields to update"}, {status: 400})
        };

        const result = await Recipe.updateOne(
            {
                _id: rcpId,
                userId: session.user.id
            },
            {
                $set: filtered
            },
            {
                runValidators: true
            }
        );
        if (result.matchedCount == 0) {
            return NextResponse.json({message: "Recipe not found"}, {status: 404})
        };

        return NextResponse.json({message: "Recipe Updated Successfully!"}, {status: 200});

    } catch (err) {
        return NextResponse.json({message: "Internal server error", err}, {status: 500})
    };
    
};
