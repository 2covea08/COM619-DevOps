"use client";
import { useState } from "react";
import { ReactFormState } from "react-dom/client";

// const [query, setQuery] = useState(""); - Required
// const [query, setQuery] = useState("" | null); - can be empty
// const [query, setQuery] = useState(flase); - tick boxes

export default function NotFound() {
    return(
        <div id="main">
            <h1 id="mainTitle">404: Page Not Found</h1>
            <div id="nfButton">
                <button id="notFound"><a href="index.html">Return Home</a></button>
            </div>
        </div>
    )
}