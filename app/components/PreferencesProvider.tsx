"use client"

import { BlockquoteHTMLAttributes, createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_IMAGE_URL } from "@/lib/defaultImage";
import { boolean } from "better-auth";
import { setDefaultAutoSelectFamily } from "net";

export type ProfileImage = { url: string, publicId: string }

type Prefs = {
    darkMode?: boolean;
    units?: boolean;
    bio?: string;
    image?: ProfileImage | null;
};

type PreferencesContextType = {
    darkMode: boolean;
    units: boolean;
    bio: string;
    image: ProfileImage;
    loaded: boolean;
    toggleDarkMode: () => Promise<void>;
    previewDarkMode: (value: boolean) => void;
    savePreferences: (prefs: Prefs) => Promise<boolean>;
    refresh: () => Promise<void>;
};

const PreferencesContext = createContext<PreferencesContextType | null>(null);

function applyTheme(isDark: boolean) {
    document.documentElement.classList.toggle("darkmode", isDark);
    try {
        localStorage.setItem("darkmode", isDark ? "active" : "inactive");
    } catch {}
}

async function patchPreferences(body: Prefs) {
    try {
        const res = await fetch("/api/preferences", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
        return res.ok ? await res.json() : null;
    } catch {
        return null;
    };
};

export function PreferencesProvider({ children }: { children: ReactNode }) {
    const [darkMode, setDarkMode] = useState(false);
    const [units, setUnits] = useState(false);
    const [bio, setBio] = useState("");
    const [image, setImage] = useState<ProfileImage>({ url: DEFAULT_IMAGE_URL, publicId: "" });
    const [loaded, setLoaded] = useState(false);

    const refresh = useCallback(async () => {
        try {
            const res = await fetch("/api/preferences");
            if (res.ok) {
                const data = await res.json();
                setDarkMode(!!data.darkMode);
                setUnits(!!data.units);
                setBio(data.bio ?? "");
                if (data.image?.url) setImage({ url: data.image.url, publicId: data.image.publicId ?? "" });
                applyTheme(!!data.darkMode);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoaded(true);
        }
    }, []);

    useEffect(() => {
        setDarkMode(document.documentElement.classList.contains("darkmode"));
        refresh();
    }, [refresh]);

    const toggleDarkMode = useCallback(async () => {
        const next = !darkMode;
        applyTheme(next);
        setDarkMode(next);
        const doc = await patchPreferences({ darkMode: next });
        if (!doc) {
            const res = await fetch("/api/preferences").catch(() => null);
            if (res?.ok) {
                applyTheme(!next);
                setDarkMode(!next);
            }
        }
    }, [darkMode]);

    const previewDarkMode = useCallback((value: boolean) => applyTheme(value), []);

    const savePreferences = useCallback(async (prefs: Prefs) => {
        const doc = await patchPreferences(prefs);
        if (!doc) return false;

        if (prefs.darkMode !== undefined) {
            setDarkMode(!!doc.darkMode);
            applyTheme(!!doc.darkMode);
        }
        if (prefs.units !== undefined) setUnits(!!doc.units);
        if (prefs.bio !== undefined) setBio(doc.bio ?? "");
        if (prefs.image !== undefined && doc.image.url) {
            setImage({ url: doc.image.url, publicId: doc.image.publicId ?? "" });
        };
        return true;
    }, []);

    return (
        <PreferencesContext.Provider
            value={{ darkMode, units, bio, image, loaded, toggleDarkMode, previewDarkMode, savePreferences, refresh }}
        >
            {children}
        </PreferencesContext.Provider>
    );
};

export function usePreferences() {
    const ctx = useContext(PreferencesContext);
    if (!ctx) throw new Error("usePreferences must be used inside <PreferencesProvider>");
    return ctx;
}