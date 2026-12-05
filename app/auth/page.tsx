import { headers } from "next/headers";
import Auth from "./authclient";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Suspense } from "react";

export default function AuthPage() {
    return (
        <Suspense fallback={<div>Loading authentication...</div>}>
            <AuthPageLoad />
        </Suspense>
    );
}

async function AuthPageLoad() {
    const session = await auth.api.getSession({ headers: await headers(),});
    if (session) {
        redirect('/profile')
    }

    return <Auth />;
}