"use-client";

import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import FavouritesPage from './favourite';

export default async function FavouritePage() {
    const session = await auth.api.getSession({headers: await headers()})
    if (!session) {
        redirect('/auth')
    }

    return <FavouritesPage />
}