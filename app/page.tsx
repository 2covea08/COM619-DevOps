"use client";
import { RenameNXCommand } from "@upstash/redis";
import { responseCookiesToRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";
import { useState, useEffect } from "react";
import { ReactFormState } from "react-dom/client";
import { useRouter } from "next/navigation";
import  Link from "next/link";

interface Recipe {
    _id: string;
    rcpName: string;
    rcpDesc?: string;
    prepTime?: number;
    cookTime?: number;
    servings?: number;
    ingredients?: string[];
    vegetarian?: boolean;
    vegan?: boolean;
    halal?: boolean;
    glutenFree?: boolean;
    dairyFree?: boolean;
    allergens?: string;
    image?: { url?: string }
}

export default function Index() {
    const [search, setSearch] = useState("");
    const [random, setRandom] = useState<Recipe[]>([])
    const [load, setLoad] = useState(true)
    const [savedIds, setSavedIds] = useState<Set<string>>(new Set())

    const router = useRouter();

    const searchSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!search.trim()) return;
        router.push(`/search?query=${encodeURIComponent(search.trim())}`);
    };

    async function getPopular() {
        try {
            const results = await fetch(`/api/recipe/popular?qty=3`)
            if (!results.ok) throw new Error("Failed to request random recipes.")
            const data: Recipe[] = await results.json()
            setRandom(data)
        } catch (error) {
            console.error(error)
        } finally {
            setLoad(false)
        }
    }

    const toggleSaved = async (recipeId: string) => {
        const wasSaved = savedIds.has(recipeId)

        setSavedIds((current) => {
            const next = new Set(current);
            if (wasSaved) next.delete(recipeId);
            else next.add(recipeId);
            return next;
        });

        try {
            const res = await fetch("/api/recipe/favourite", {
                method: wasSaved ? "DELETE" : "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ rcpId: recipeId })
            })
            if (!res.ok) throw new Error(String(res.status))
        } catch {
            setSavedIds((current) => {
                const next = new Set(current);
                if (wasSaved) next.add(recipeId);
                else next.delete(recipeId);
                return next;
            });
        }
    }

    useEffect(() => {
        getPopular()
    }, [])

    useEffect(() => {
        const loadFavourites = async () => {
            try {
                const res = await fetch("/api/recipe/favourite", { credentials: "include" })
                if (!res.ok) return
                const data = await res.json()
                setSavedIds(new Set(data.filter(Boolean).map((r: Recipe) => r._id)))
            } catch {

            }
        }
        loadFavourites()
    }, [])
    
    return (
        <div id="main">
            <p id="mainSub">Campus Favorites</p>
            <h1 id="mainTitle">Meals students are making right now</h1>
            <p id="mainDesc">Quick, affordable recipes that work in halls, shared kitchens and tiny student spaces.</p>
            <div id="rcpContainer">
                {load && <p>Loading recipes.</p>}
                {!load && random.map((recipe) => (
                    <Link href={`/recipedetails/${recipe._id}`} className="recipe" key={recipe._id}>
                        <div className="imgContainer">
                            {recipe.image?.url && (
                                <img src={recipe.image.url} alt={recipe.rcpName} />
                            )}
                        </div>
                        <div className="info">
                            <h2>{recipe.rcpName}</h2>
                            <p>Prep Time: {recipe.prepTime ?? 0} mins - Cook Time: {recipe.cookTime ?? 0} mins - Serves: {recipe.servings ?? "0"}</p>
                        </div>
                        <button
                            type="button"
                            className={`favButton ${savedIds.has(recipe._id) ? "saved" : ""}`}
                            aria-pressed={savedIds.has(recipe._id)}
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                toggleSaved(recipe._id)
                            }}
                        >
                            {savedIds.has(recipe._id) ? "★ Saved" : "☆ Save recipe"}
                        </button>
                    </Link>
                ))}
            </div>
            <form id="searchContainer" action="/search" onSubmit={searchSubmit}>
                <label htmlFor="searchBar" id="searchText">Search for a recipe</label>
                <input type="search" id="searchBar" name="query" required value={search} onChange={(e) => setSearch(e.target.value)}></input>
                <button id="searchButton" type="submit">Search</button>
            </form>
            <div id="searcResults"></div>
        </div>
    );
}
