import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import DisplayDetailsPage from "./displaydetails";

export default async function RecipeDetailPage() {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
        redirect("/auth");
    }

    return <DisplayDetailsPage />;
}