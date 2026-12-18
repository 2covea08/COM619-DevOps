"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { DEFAULT_IMAGE_URL } from "@/lib/defaultImage";
import Link from "next/link";

type ProfileResponse = {
    user: { _id: string; name?: string; displayUsername?: string };
    extra: { bio?: string; image?: { url?: string } } | null;
    recipe: UserRecipe[];
}

type UserRecipe = {
    _id: string;
    rcpDesc?: string;
    image?: { url?: string };
    prepTime?: number;
    cookTime?: number;
    servings?: number;
    likes?: unknown[];
    rcpName?: string;
}

export default function ProfilePage() {
    const { userId } = useParams<{ userId: string }>()
    // The key resets all state when moving from one profile to another
    return <Profile key={userId} userId={userId} />
}

function Profile({ userId }: { userId: string }) {
    const [profile, setProfile] = useState<ProfileResponse | null>(null)
    const [profileError, setProfileError] = useState("")

    useEffect(() => {
        async function loadProfile() {
            const res = await fetch(`/api/profile?userId=${encodeURIComponent(userId)}`, { cache: "no-store" })
            if (res.status === 404) {
                setProfileError("User not found")
                return
            }
            if (res.status === 429) {
                setProfileError("Too many requests, try again later")
                return
            }
            if (!res.ok) throw new Error(`Profile request failed: ${res.status}`)
            setProfile(await res.json())
            setProfileError("")
        }

        loadProfile().catch((err) => {
            console.error(err)
            setProfileError("Could not load this profile")
        })
    }, [userId])

    if (profileError || !profile) {
        return (
            <div id="main" className="accountMain">
                <p role="status">{profileError || "Loading profile"}</p>
            </div>
        )
    }

    const { user, extra, recipe: recipes } = profile
    const showName = user.displayUsername || user.name || "Student cook"
    const totalLikes = recipes.reduce((sum, r) => sum + (r.likes?.length ?? 0), 0)

    return (
        <div id="main" className="accountMain">
            <div id="statsSect">
                <div id="tbLeft">
                    <p className="subtitle">Student cook</p>
                    <h1 className="title" id="mainName">{showName}</h1>
                    <p className="decription">{extra?.bio || "This user hasn't added a bio yet."}</p>
                </div>

                <div id="tbRight">
                    <div id="user">
                        <img src={extra?.image?.url || DEFAULT_IMAGE_URL} alt={`${showName}'s profile picture`}></img>
                        <h2 id="secondName">{showName}</h2>
                    </div>
                    <div id="stats">
                        <div id="recipe">
                            <h2>{recipes.length}</h2>
                            <p>Recipes</p>
                        </div>
                        <div id="likes">
                            <h2>{totalLikes}</h2>
                            <p>Favourites</p>
                        </div>
                    </div>
                </div>
            </div>

            <div id="myRecipes">
                <div className="sectHead">
                    <p className="subtitle">Recipes</p>
                    <h1 className="title">Recipes by {showName}</h1>
                </div>

                <div className="rcpContainer">
                    {recipes.length === 0 && <p>{showName} hasn&apos;t shared any recipes yet.</p>}

                    {recipes.map((recipe) => (
                        <div className="rcp" key={recipe._id}>
                            <div className="imgContainer">
                                <img className="ph" src={recipe.image?.url} alt={recipe.rcpName || "Recipe image"}></img>
                            </div>

                            <div className="info">
                                <h2>
                                    <Link className="cardLink" href={`/recipedetails/${recipe._id}`}>
                                        {recipe.rcpName || recipe.rcpDesc || "Untitled recipe"}
                                    </Link>
                                </h2>
                                <p>By {showName} - {(recipe.prepTime ?? 0) + (recipe.cookTime ?? 0)} mins - serves {recipe.servings ?? 1}</p>
                            </div>

                            <div className="rcpStats">
                                <div className="rcpLikes">
                                    <h2>{recipe.likes?.length ?? 0}</h2>
                                    <p>Favourites</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
