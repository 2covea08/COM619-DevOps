"use client";
import { useState } from "react";
import { ReactFormState } from "react-dom/client";

export default function Index() {
    const [search, setSearch] = useState("");
    
    return (
        <div id="main">
            <p id="mainSub">Campus Favorites</p>
            <h1 id="mainTitle">Meals students are making right now</h1>
            <p id="mainDesc">Quick, affordable recipes that work in halls, shared kitchens and tiny student spaces.</p>
            <div id="rcpContainer">
                <div className="recipe">
                    <div className="imgContainer">
                        <img className="ph1" src="images/placeholder.png" alt="Placeholder image."></img>
                    </div>
                    <div className="info">
                        <h2>This is a test.</h2>
                        <p>By Test User - 10 mins - serves 2</p>
                    </div>
                </div>
                <div className="recipe">
                    <div className="imgContainer">
                        <img className="ph1" src="images/placeholder.png" alt="Placeholder image."></img>
                    </div>
                    <div className="info">
                        <h2>This is a test.</h2>
                        <p>By Test User - 10 mins - serves 2</p>
                    </div>
                </div>
                <div className="recipe">
                    <div className="imgContainer">
                        <img className="ph1" src="images/placeholder.png" alt="Placeholder image."></img>
                    </div>
                    <div className="info">
                        <h2>This is a test.</h2>
                        <p>By Test User - 10 mins - serves 2</p>
                    </div>
                </div>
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

