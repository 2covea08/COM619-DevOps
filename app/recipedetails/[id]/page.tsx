import { Suspense } from "react";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import DisplayDetailsPage from "../recipedetails";

export default function RecipeDetailPage() {
    return (
        <Suspense fallback={<p>Loading recipe...</p>}>
            <ProtectedRecipe />
        </Suspense>
    );
}

async function ProtectedRecipe() {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
        redirect("/auth");
    }

    return <DisplayDetailsPage />;
}