import { Suspense } from "react";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import DisplayDetailsPage from "../recipedetails";

export default function RecipeDetailPage() {
    return (
        <Suspense fallback={<p>Loading recipe...</p>}>
            <DisplayDetailsPage />
        </Suspense>
    );
}