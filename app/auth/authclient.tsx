"use client";

import { useState } from "react";
import { signIn, signUp, signInSocial } from "@/lib/actions/auth-actions";
import { redirect, useRouter } from "next/navigation";

export default function Auth() {
    const [isSignIn, setIsSignIn] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    const googleLogin = async () => {
        try{
            const url: string = await signInSocial()
            router.push(url)
        } catch(err) {
            alert(err)
        }
    }

    const emailLogin = async (e: React.SubmitEvent) => {
        e.preventDefault()
        setError("");
        try {
            if (isSignIn) {
                const login = await signIn(email, password);
                if (login.error || !login.user) {
                    setError(
                        login.error?.message || "Incorrect email or password. Please try again."
                    );
                    return;
                }
            } else {
                const signup = await signUp(email, password, name, username)
                if (signup.error || !signup.user) {
                    setError(
                        signup.error?.message || "Unable to create your account. Please try again."
                    );
                    return;
                }
            } router.push("/index")
        } catch(err) {
            console.error("Authentication error:", err);
            setError(
                err instanceof Error ? err.message : "Something went wrong. Please try again."
            );
        }
    }

    return (
        <div id="mn">
        <div id="pgtitle">
            <p id="mainSub">WELCOME BACK</p>
            <h1 id="mainTitle">{isSignIn ? "Sign in to your kitchen" : "Join Student Bites"}</h1>
            <p id="mainDesc">Pick up where you left off - saved meals, shopping ideas and the student cooks you follow are waiting.</p>
        </div>

        <div id="lgn">
            <div id="form">
                <form onSubmit={emailLogin}>
                    {!isSignIn && (
                        <div id="fn">
                            <label htmlFor="fullname">
                                Full Name
                            </label>
                            <input type="text" id="fullname" name="fullname" placeholder="Enter Full Name" 
                            required value={name} onChange={(e) => setName(e.target.value)}></input>
                        </div>
                    )}
                    {!isSignIn && (
                        <div id="dn">
                            <label htmlFor="username">
                                Username
                            </label>
                            <input type="text" id="username" name="username" placeholder="Enter Username" 
                            required value={username} onChange={(e) => setUsername(e.target.value)}></input>
                        </div>
                    )}
                    <div id="eml">
                        <label htmlFor="first">
                            Email
                        </label>
                        <input type="text" id="first" name="first" placeholder="Enter your email" 
                        required value={email} onChange={(e) => {
                            setEmail(e.target.value);
                            setError("");
                        }}></input>
                    </div>
                    
                    <div id="pwrd">
                        <label htmlFor="password">
                            Password
                        </label>
                        <input type="password" id="password" name="password" placeholder="Enter your password" 
                        required value={password} onChange={(e) => {
                            setPassword(e.target.value)
                            setError("")
                        }}></input>
                    </div>

                    {error && (
                            <p role="alert" className="auth-error">
                                {error}
                            </p>
                        )}

                    <div className="wrap">
                        <button type="submit">
                            {isSignIn ? "Log in to Student Bites" : "Create a free account"}
                        </button> 
                        <button type="button" className="google" onClick={googleLogin}>
                            <img src="/github_sso.png" alt="Sign in with Github"></img>
                            <span>Sign in with Github</span>
                        </button>
                    </div>
                    <div id="cre">  
                        <button type="button" onClick={() => {
                            setIsSignIn(!isSignIn);
                            setEmail("");
                            setPassword("");
                            setName("");
                            setUsername("");
                            }} id="crelnk">{isSignIn ? "Create a free account" : "Sign in"}</button>  
                    </div>
                </form>
            </div>
        </div>

    </div>
    )
};