"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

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
    image?: {
        url?: string;
        publicId?: string;
    };
}

export default function Search() {
    return (
        <Suspense>
            <SearchContent />
        </Suspense>
    );
}

function SearchContent() {
    const urlQuery = useSearchParams().get("query") ?? "";

    const [query, setQuery] = useState("");
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [error, setError] = useState("");
    const [savedIds, setSavedIds] = useState<Set<string>>(new Set())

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

    const searchHandler = async (term: string = query) => {
        const trimmed = term.trim();

        setError("");
        setRecipes([]);

        if (!trimmed) {
            setError("Please enter a query to search for.");
            return;
        }

        try {
            const response = await fetch(`/api/recipe/search?query=${encodeURIComponent(trimmed)}`);
            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "No recipes found.");
                return;
            }

            setRecipes(Array.isArray(data) ? data : data.results ?? []);
        } catch (err) {
            setError("Failed to connect to the server.");
        }
    };

    useEffect(() => {
        if (!urlQuery) return;
        setQuery(urlQuery);
        searchHandler(urlQuery);
    }, [urlQuery]);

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

    return(
        <div id="main" className="searchMain">
            <p id="mainSub">Find your next meal</p>
            <h1 id="mainTitle">What are you hungry for?</h1>
            <p id="mainDesc">From a quick lunch to a cupboard-only dinner, find a recipe that fits student life.</p>

            <form id="searchContainer" onSubmit={(e) => {e.preventDefault(); searchHandler()}}>
                <label htmlFor="searchBar" id="searchText">Search for a recipe</label>
                <input type="search" id="searchBar" name="searchBar" value={query} onChange={(e) => {setQuery(e.target.value); if (error) setError("")}}/>
                <button type="submit" id="searchButton">Search</button>
            </form>

            {recipes.length > 0 && (
                <div id="resultsContainer">
                    {recipes.map((recipe) => (
                        <Link href={`/recipedetails/${recipe._id}`} key={recipe._id} className="recipeCard">
                            <div className="imgContainer">
                                {recipe.image?.url && (
                                    <img src={recipe.image.url} alt={recipe.rcpName} />
                                )}
                            </div>
                            <h2>
                                <Link href={`/recipedetails/${recipe._id}`} className="cardLink">
                                    {recipe.rcpName}
                                </Link>
                            </h2>
                            <p>Prep Time: {recipe.prepTime} mins - Cook Time: {recipe.cookTime} mins - Servings: {recipe.servings}</p>
                            <button
                                className={`favButton ${savedIds.has(recipe._id) ? "saved" : ""}`}
                                onClick={() => toggleSaved(recipe._id)}
                                aria-pressed={savedIds.has(recipe._id)}
                            >
                                {savedIds.has(recipe._id) ? "★ Saved" : "☆ Save recipe"}
                            </button>
                        </Link>
                    ))}
                </div>
            )}
            
            {error && <p className="searchError">{error}</p>}

        </div>
    )
}