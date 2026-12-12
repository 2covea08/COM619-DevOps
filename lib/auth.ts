import { betterAuth } from 'better-auth';
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import clientPromise from "@/lib/auth-db";
import { nextCookies } from "better-auth/next-js";
import { username } from "better-auth/plugins"

const client = await clientPromise;
const db = client.db();

export const auth = betterAuth({
    database: mongodbAdapter(db, {
        client,
    }),
    emailAndPassword: {
        enabled: true,
    },
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
        github: {
            clientId: process.env.GITHUB_CLIENT_ID as string,
            clientSecret: process.env.GITHUB_CLIENT_SECRET as string,

            mapProfileToUser: (profile) => ({
                username: profile.login,
                displayUsername: profile.login
            })
        },
    },
    plugins: [nextCookies(), username()],
});