"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createAuthClient } from "better-auth/react";

const authClient = createAuthClient();

type UserRecipe = {
    _id: string;
    rcpName: string;
    image?: { url?: string };
    prepTime?: number;
    cookTime?: number;
    servings?: number;
    likes?: [];
};

export default function OwnRecipes() {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();
    const userId = session?.user.id;

    const [recipes, setRecipes] = useState<UserRecipe[] | null>(null);
    const [showName, setShowName] = useState("");

    useEffect(() => {
        if (!userId) return;

        async function loadPage(id: string) {
            const [recipeRes, userRes] = await Promise.all([
                fetch(`/api/recipe?userId=${encodeURIComponent(id)}`, { cache: "no-store" }),
                fetch("/api/preferences", { cache: "no-store" }),
            ]);

            if (userRes.ok) {
                const user = await userRes.json();
                setShowName(user.displayUsername || user.name);
            }

            if (!recipeRes.ok) throw new Error("Failed to load recipes");
            const data = await recipeRes.json();
            setRecipes(data.result);
        }

        loadPage(userId).catch(console.error);
    }, [userId]);

    if (!isPending && !session) return <p>Please log in to see your recipes.</p>;

    return (
        <div id="main" className="accountMain">
            <div id="myRecipes">
                <div className="sectHead">
                    <p className="subtitle">Your student recipes</p>
                    <h1 className="title">Recipes you’re sharing</h1>
                    <p className="decription">Review performance, update a published recipe or pick up a draft exactly where you left it.</p>
                </div>

                <div className="rcpContainer">
                    {recipes?.length === 0 && <p>You haven&apos;t shared any recipes yet.</p>}

                    {recipes?.map((recipe) => (
                        <div className="rcp" key={recipe._id}>
                            <div className="imgContainer">
                                {recipe.image?.url && <img src={recipe.image.url} alt={recipe.rcpName} />}
                            </div>

                            <div className="info">
                                <h2>{recipe.rcpName}</h2>
                                <p>By {showName} - {(recipe.prepTime ?? 0) + (recipe.cookTime ?? 0)} mins - serves {recipe.servings ?? 1}</p>
                            </div>

                            <div className="rcpStats">
                                <div className="rcpLikes">
                                    <h3>{recipe.likes?.length ?? 0}</h3>
                                    <p>Likes</p>
                                </div>
                                <div className="rcpFavs">
                                    <h3>0</h3>
                                    <p>Favourites</p>
                                </div>
                            </div>

                            <div className="rcpButtons">
                                <button className="editRcp" type="button" onClick={() => router.push(`/edit/${recipe._id}`)}>
                                    Edit recipe
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}