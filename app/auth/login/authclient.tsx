"use client";

import { useState } from "react";
import { signIn } from "@/lib/actions/auth-actions";
import { redirect } from "next/navigation";

export default function Login() {
    const [isSignIn, setIsSignIn] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const emailLogin = async (e: React.SubmitEvent) => {
        e.preventDefault()
        try {
            if (isSignIn) {
                const login = await signIn(email, password);
                if (!login.user) {
                    alert("Incorrect Login")
                }
            }
        } catch(err) {
            alert(err)
        } finally {
            redirect("/")
        }
    }

    return (
        <div id="mn">
        <div id="pgtitle">
            <p id="mainSub">WELCOME BACK</p>
            <h1 id="mainTitle">Sign in to your kitchen</h1>
            <p id="mainDesc">Pick up where you left off - saved meals, shopping ideas and the student cooks you follow are waiting.</p>
        </div>

        <div id="lgn">
            <div id="form">
                <form onSubmit={emailLogin}>
                    <div id="eml">
                        <label htmlFor="first">
                            Email
                        </label>
                        <input type="text" id="first" name="first" placeholder="Enter your email" 
                        required onChange={(e) => setEmail(e.target.value)}></input>
                    </div>
                    
                    <div id="pwrd">
                        <label htmlFor="password">
                            Password
                        </label>
                        <input type="password" id="password" name="password" placeholder="Enter your password" 
                        required onChange={(e) => setPassword(e.target.value)}></input>
                    </div>
                    <div>
                        <input type="checkbox" value="lsRememberMe" id="rememberMe"></input> 
                        <label htmlFor="rememberMe" id="rm">Remember me</label>
                    </div>
                    <div className="wrap">
                        <button type="submit">
                            Log in to Student Bites
                        </button> 
                    </div>
                    <div id="cre">
                        <p>New to Student Bites?</p>
                        <a id="crelnk" href="signup.html">Create a free account</a>  
                    </div>
                </form>
            </div>
        </div>

    </div>
    )
};