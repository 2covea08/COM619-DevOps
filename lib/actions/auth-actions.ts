"use server";

import { redirect } from "next/navigation";
import { auth } from "../auth";
import { headers } from "next/headers";

export const signUp = async (email: string, password: string, name: string, username: string) => {
    const result = await auth.api.signUpEmail({
        body: {
            email, password, name, username, callbackURL: "/"
        },
    });

    return result;
};

export const signIn = async (email: string, password: string) => {
    const result = await auth.api.signInEmail({
        body: {
            email, password, callbackURL: "/"
        },
    });

    return result;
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