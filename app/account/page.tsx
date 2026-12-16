import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import Account from './account-page'

export default async function AccountPage() {
    const session = await auth.api.getSession({headers: await headers()})
    if (!session) {
        redirect('/auth')
    }

    return <Account />
}