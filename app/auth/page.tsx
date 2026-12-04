import { headers } from "next/headers";
import Auth from "./authclient";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AuthPage() {
    const session = await auth.api.getSession({ headers: await headers(),});
    if (session) {
        redirect('/profile')
    }

    return <Auth />;
}