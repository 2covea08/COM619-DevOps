import { auth } from "@/lib/auth";
import dbConnect from "@/lib/mongodb";
import Favourite from "@/model/Favourite";
import Recipe from "@/model/Recipe";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        await dbConnect()

        const session = await auth.api.getSession({ headers: await headers() })
        if (!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const mine = await Recipe.find({ userId: session.user.id }).select("_id").lean()
        const ids = mine.map((r) => r._id)

        const counts = await Favourite.aggregate([
            { $match: { rcpId: { $in: ids } } },
            { $group: { _id: "$rcpId", count: { $sum: 1 } } }
        ])

        const result: Record<string, number> = {}
        for (const c of counts) result[String(c._id)] = c.count

        return NextResponse.json(result)
    } catch (err) {
        console.log(err)
        return NextResponse.json({ message: "Internal server error" }, { status: 500 })
    }
}