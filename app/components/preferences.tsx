"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface Preferences {
    darkmode: boolean;
    units: boolean;
    image: {
        url: string;
        publicId: string;
    };
    bio: string;
}

interface prefContext {
    preferences: Preferences | null;
    getPreferences: () => Promise<void>;
    updatePreferences: (updates: Partial<Preferences>) => Promise<void>;
}

const preferenceContext = createContext<prefContext | undefined>(undefined);

export function PrefProvider({ children }: { children: ReactNode }) {
    const [preferences, setPreferences] = useState<Preferences | null>(null);

    async function getPreferences() {
        try {
            const response = await fetch("/api/preferences", {
                cache: "no-store",
        });

        if (!response.ok) {
            throw new Error("Failed to fetch preferences");
        }
        const data = await response.json()
        setPreferences(data.preferences)
    } catch (err) {
        console.log(err)
    }};

    async function updatePreferences(updates: Partial<Preferences>) {
        const response = await fetch("/api/preferences", {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(updates)
        });

        if (!response.ok) {
            throw new Error("Failed to update preferences")
        }
        const data = await response.json()
        setPreferences(data.preferences)
    }

    useEffect(() => {
        getPreferences();
    }, []);

    return (
        <preferenceContext.Provider value={{preferences, getPreferences, updatePreferences}}>
            {children}
        </preferenceContext.Provider>
    );
};

export function prefUse() {
    const context = useContext(preferenceContext);

    return context;
}