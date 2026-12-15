"use server";

import { redirect } from "next/navigation";
import { auth } from "../auth";
import { headers } from "next/headers";

export const signUp = async (email: string, password: string, name: string, username: string) => {
    try{
        const result = await auth.api.signUpEmail({
            body: {
                email, password, name, username, callbackURL: "/"
            },
        });

        return {success: true, user: result.user, error: null};
    } catch (error: any) {
        console.error("Error signing up:", error);
        return {success: false, user: null, error: error.message || "An error occurred during sign up."};
    }
};

export const signIn = async (email: string, password: string) => {
    try {
        const result = await auth.api.signInEmail({
            body: {
                email, password, callbackURL: "/"
            },
        });

        return {success: true, user: result.user, error: null};
    } catch (error: any) {
        console.error("Error signing in:", error);
        return {success: false, user: null, error: error.message || "Incorrect email or password."};
    }
};

export const signInSocial = async () => {
  const { url } = await auth.api.signInSocial({
    body: {
      provider: "github",
      callbackURL: "/",
    },
  });
  
  if (typeof url !== "string" || !url) {
        throw new Error("Failed to generate Github sign-in URL");
    }

    return url;

};

export const signOut = async () => {
    const result = await auth.api.signOut({headers: await headers()});

    return result;
};