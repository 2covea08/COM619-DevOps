"use client";
import { useState } from "react";
import { ReactFormState } from "react-dom/client";

// const [query, setQuery] = useState(""); - Required
// const [query, setQuery] = useState("" | null); - can be empty
// const [query, setQuery] = useState(flase); - tick boxes


export default function Search() {
    const [query, setQuery] = useState("");
    return(
        <div id="main">
            <p id="mainSub">Find your next meal</p>
            <h1 id="mainTitle">What are you hungry for?</h1>
            <p id="mainDesc">From a quick lunch to a cupboard-only dinner, find a recipe that fits student life.</p>
            
            <div id="searchContainer">
                <label htmlFor="searchBar" id="searchText">Search for a recipe</label>
                <input type="search" id="searchBar" name="searchBar" value={query} onChange={(e) => setQuery(e.target.value)}></input>
                <button id="searchButton">Search</button>
            </div>
            
            <div id="quickSearch">
                <p>Popular searches</p>
                <button id="btn1">Pasta</button>
                <button id="btn2">Chicken</button>
                <button id="btn3">Rice</button>
                <button id="btn4">Vegetarian</button>
                <button id="btn5">No-cook lunch</button>
            </div>

            <div id="filters">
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
            </div>
        </div>
    )
}