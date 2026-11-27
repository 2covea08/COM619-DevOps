import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import Profile from './profile-page';

export default async function ProfilePage() {
    const session = await auth.api.getSession({headers: await headers()})
    if (!session) {
        redirect('/auth/login')
    }

    return <Profile />
}