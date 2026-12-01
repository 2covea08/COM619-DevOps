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
                setError(data.message || "Something went wrong.");
                return
            }

            setRecipes(Array.isArray(data) ? data :data.results ?? data.results ?? []);

        } catch(err) {
            setError("Failed to connect to the server.")
        }
    }

    return(
        <div id="main">
            <p id="mainSub">Find your next meal</p>
            <h1 id="mainTitle">What are you hungry for?</h1>
            <p id="mainDesc">From a quick lunch to a cupboard-only dinner, find a recipe that fits student life.</p>

            {/* <div id="quickSearch">
                <p>Popular searches</p>
                <button id="btn1">Pasta</button>
                <button id="btn2">Chicken</button>
                <button id="btn3">Rice</button>
                <button id="btn4">Vegetarian</button>
                <button id="btn5">No-cook lunch</button>
            </div> */}

            {/* <div id="filters">
                <div className="filterDDM">
                    <button onClick="myFunction()" id="dietFilterBtn">Dietary Needs</button>
                    <div id="dietPrefFilter" className="filterDDM-content">
                        <input type="text" placeholder="Search.." id="dietPrefInput" onkeyup="filterFunction()"></input>
                        <a>Vegetarian</a>
                        <a>Vegan</a>
                        <a>Halal</a>
                        <a>Gluten-free</a>
                        <a>Dairy-free</a>
                    </div>
                </div>
            </div> */}
            
            <div id="searchContainer">
                <label htmlFor="searchBar" id="searchText">Search for a recipe</label>
                <input type="search" id="searchBar" name="searchBar" value={query} onChange={(e) => setQuery(e.target.value)}></input>
                <button id="searchButton" onClick={() => searchHandler()}>Search</button>
            </div>

            {Array.isArray(recipes) && recipes.length > 0 && (
                <div id="resultsContainer">
                    {recipes.map((recipe) => (
                        <div key={recipe._id} className="recipeCard">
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