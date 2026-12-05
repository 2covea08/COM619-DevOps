import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Navigation from "./Navigation";

export default async function AuthNavigation() {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    return <Navigation session={session} />;
}
