import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0"></meta>
          <link rel="stylesheet" href="global.css" />
          <title>Student Bites</title>
        </head>
        <body className="min-h-full flex flex-col">
        <div id="header">
        <div id="title">
            <a href="index.html"><img className="ph1" src="images/SB_Logo_2.png" alt="Placeholder image."></img></a>
        </div>
        <div id="navbar">
            <div className="ddmContainer">
                <button className="ddmButton">Meals
                    <i className="fa fa-caret-down"></i>  
                </button>
                <div className="ddmContent">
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
                    <a>Favorite Recipies</a>
                    <a>View Profile</a>
                    <a>Login/Logout</a>
                    <a>Sign-Up</a>
                </div>
            </div>
        </div>
    </div>

    {children}
        </body>
      </html>
  );
}
