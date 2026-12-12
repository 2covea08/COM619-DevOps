"use client";

import Link from "next/link";
import Image from "next/image";
import { auth } from "@/lib/auth";
import { signOut } from "@/lib/actions/auth-actions";
import { redirect } from "next/navigation";
import LightDarkToggle from "./DarkLightToggle"

type Session = typeof auth.$Infer.Session

const handleSignOut = async () => {
    await signOut();
    redirect('/');
}

export default function Navigation({ session }: { session: Session | null }) {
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
                        {<Link href="/search">Search</Link>}
                        <a>Trending</a>
                    </div>
                </div>
                <div className="ddmContainer">
                    <button className="ddmButton">Account
                        <i className="fa fa-caret-down"></i>  
                    </button>
                    <div className="ddmContent">
                        {session && <a>{session.user.username}</a>}
                        {session && <Link href="/account/own-recipes">My Recipies</Link>}
                        <a>Favorite Recipes</a>
                        {session && <Link href="/account">View Profile</Link>}
                        {session && <Link href="/create">Create Recipe</Link>}
                        {!session && <Link href={'/auth'}>Login</Link>}
                        {session && <button className="ddmButton" onClick={handleSignOut}>Sign Out</button>}
                </div>
            </div>
            <div id="lghtdk">
                <LightDarkToggle />
            </div>
        </div>
        </div>
    )
}
 