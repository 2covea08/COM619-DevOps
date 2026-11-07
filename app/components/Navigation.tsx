"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navigation() {
    return(
            <div id="header">
                <div id="title">
                    <Link href='/'>
                        <img className="ph1" src="/SB_Logo_2.png" alt="Student Bites"></img>
                    </Link>
            </div>
            <div id="navbar">
                <div className="ddmContainer">
                    <button className="ddmButton">Meals
                        <i className="fa fa-caret-down"></i>  
                    </button>
                    <div className="ddmContent">
                        <a href="browse.html">Search</a>
                        <a>Trending</a>
                        <a>Easy</a>
                        <a>'Gourmet'</a>
                    </div>
                </div>
                <div className="ddmContainer">
                    <button className="ddmButton">Account
                        <i className="fa fa-caret-down"></i>  
                    </button>
                    <div className="ddmContent">
                        <a>My Recipies</a>
                        <a>Favorite Recipes</a>
                        <a href="account.html">View Profile</a>
                        <Link href={'/login'}>Login</Link>
                        <Link href={'/signup'}>Sign-Up</Link>
                </div>
            </div>
        </div>
        </div>
    )
}
 