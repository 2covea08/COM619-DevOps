"use client";
import { RenameNXCommand } from "@upstash/redis";
import { responseCookiesToRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";
import { useState } from "react";
import { ReactFormState } from "react-dom/client";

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
    const [query, setQuery] = useState("");
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [error, setError] = useState("");

    const searchHandler = async () => {
        setError("");
        setRecipes([]);
        try{
            const response = await fetch(`/api/recipe/search?query=${encodeURIComponent(query.trim())}`)
            const data = await response.json()
            console.log(data)

            if (!response.ok) {
                setError(data.message || "No recipes found.");
                return
            }

            setRecipes(Array.isArray(data) ? data :data.results ?? data.results ?? []);

        } catch(err) {
            setError("Failed to connect to the server.")
        }
    }

    return(
        <div id="main" className="searchMain">
            <p id="mainSub">Find your next meal</p>
            <h1 id="mainTitle">What are you hungry for?</h1>
            <p id="mainDesc">From a quick lunch to a cupboard-only dinner, find a recipe that fits student life.</p>

            <div id="quickSearch">
                <p>Popular searches</p>
                <button id="btn1">Vegetarian</button>
                <button id="btn2">Vegan</button>
                <button id="btn3">Halal</button>
                <button id="btn4">Gluten-free</button>
                <button id="btn5">Dairy-free</button>
            </div>
            
            <div id="searchContainer">
                <label htmlFor="searchBar" id="searchText">Search for a recipe</label>
                <input type="search" id="searchBar" name="searchBar" value={query} onChange={(e) => setQuery(e.target.value)}></input>
                <button id="searchButton" onClick={() => searchHandler()}>Search</button>
            </div>

            {Array.isArray(recipes) && recipes.length > 0 && (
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