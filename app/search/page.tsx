"use client";
import { Suspense, useEffect, useLayoutEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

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

    useLayoutEffect(() => {
        return () => {
            setQuery("");
            setRecipes([]);
            setError("");
        };
    }, []);

const searchHandler = async (term: string = query) => {
    setError("");
    setRecipes([]);
    try{
        const response = await fetch(`/api/recipe/search?query=${encodeURIComponent(term.trim())}`)
            const data = await response.json()

            if (!response.ok) {
                setError(data.message || "No recipes found.");
                return
            }

            setRecipes(Array.isArray(data) ? data : data.results ?? []);

        } catch(err) {
            setError("Failed to connect to the server.")
        }
    }

    useEffect(() => {
        if (!urlQuery) return;
        setQuery(urlQuery);
        searchHandler(urlQuery);
    }, [urlQuery]);

    return(
        <div id="main" className="searchMain">
            <p id="mainSub">Find your next meal</p>
            <h1 id="mainTitle">What are you hungry for?</h1>
            <p id="mainDesc">From a quick lunch to a cupboard-only dinner, find a recipe that fits student life.</p>

            {/* <div id="quickSearch">
                <p>Popular searches</p>
                <button id="btn1">Vegetarian</button>
                <button id="btn2">Vegan</button>
                <button id="btn3">Halal</button>
                <button id="btn4">Gluten-free</button>
                <button id="btn5">Dairy-free</button>
            </div> */}
            
            <div id="searchContainer">
                <label htmlFor="searchBar" id="searchText">Search for a recipe</label>
                <input type="search" id="searchBar" name="searchBar" value={query} onChange={(e) => setQuery(e.target.value)}></input>
                <button id="searchButton" onClick={() => searchHandler()}>Search</button>
            </div>

            {recipes.length > 0 && (
                <div id="resultsContainer">
                    {recipes.map((recipe) => (
                        <div key={recipe._id} className="recipeCard">
                            <div className="imgContainer">
                                {recipe.image?.url && (
                                    <img src={recipe.image.url} alt={recipe.rcpName} />
                                )}
                            </div>
                            <h2>{recipe.rcpName}</h2>
                            <p>Prep Time: {recipe.prepTime} mins - Cook Time: {recipe.cookTime} mins - Servings: {recipe.servings}</p>
                        </div>
                    ))}
                </div>
            )}
            
            {error && <p>{error}</p>}

        </div>
    )
}