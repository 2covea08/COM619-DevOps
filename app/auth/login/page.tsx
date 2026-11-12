import { headers } from "next/headers";
import Login from "./authclient";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function LoginPage() {
    const session = await auth.api.getSession({ headers: await headers(),});
    if (session) {
        redirect('/')
    }

    return <Login />;
}