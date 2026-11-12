"use client";

import Link from "next/link";
import Image from "next/image";
import { auth } from "@/lib/auth";
import { signOut } from "@/lib/actions/auth-actions";
import { redirect } from "next/navigation";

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
                        {session && <a>{session.user.username}</a>}
                        <a>My Recipies</a>
                        <a>Favorite Recipes</a>
                        {session && <Link href="/profile">View Profile</Link>}
                        {!session && <Link href={'/auth/login'}>Login</Link>}
                        {!session && <Link href={'/auth/signup'}>Sign-Up</Link>}
                        {session && <button onClick={handleSignOut}>Sign Out</button>}
                </div>
            </div>
        </div>
        </div>
    )
}
 