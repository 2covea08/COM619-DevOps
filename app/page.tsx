"use client";
import { RenameNXCommand } from "@upstash/redis";
import { responseCookiesToRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";
import { useState, useEffect } from "react";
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

export default function Index() {
    const [search, setSearch] = useState("");
    const [random, setRandom] = useState<Recipe[]>([])
    const [load, setLoad] = useState(true)

    async function getPopular() {
        try {
            setLoad(false)
            const results = await fetch(`/api/recipe/popular?qty=3`)
            if (!results.ok) throw new Error ("Failed to request random recipes.")
            const data: Recipe[] = await results.json()
            setRandom(data)
        } catch (error) {
            console.error(error)
        } finally {
            setLoad(false)
        }
    }

    // getPopular()

    useEffect(() => {
        getPopular()
    }, [])
    
    return (
        <div id="main">
            <p id="mainSub">Campus Favorites</p>
            <h1 id="mainTitle">Meals students are making right now</h1>
            <p id="mainDesc">Quick, affordable recipes that work in halls, shared kitchens and tiny student spaces.</p>
            <div id="rcpContainer">
                {load && <p>Loading recipes.</p>}
                {!load && random.map((recipe) => (
                    <div className="recipe" key={recipe._id}>
                        <div className="info">
                            <h2>{recipe.rcpName}</h2>
                            <p>Prep Time: {recipe.prepTime ?? 0} mins - Cook Time: {recipe.cookTime ?? 0} mins - Serves: {recipe.servings ?? "0"}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div id="searchContainer">
                <label htmlFor="searchBar" id="searchText">Search for a recipe</label>
                <input type="search" id="searchBar" name="searchBar" value={search} onChange={(e) => setSearch(e.target.value)}></input>
                <button id="searchButton">Search</button>
            </div>
            <div id="searcResults"></div>
        </div>
    );
}