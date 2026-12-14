'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';


type Recipe = {
  _id: string;
  rcpName: string;
  rcpDesc?: string;
  image?: string;                 // URL of the meal photo
  ingredients: string | string[];
  steps?: string | string[];
  tip?: string;                   // optional: shown in the green callout
  vegetarian?: boolean;
  vegan?: boolean;
  halal?: boolean;
  glutenFree?: boolean;
  dairyFree?: boolean;
  prepTime?: number;
  cookTime?: number;
  servings?: number;
  allergens?: string;
  likes?: number;
  authorName?: string;
  isFavourite?: boolean;          // optional: whether this user has saved it
};

type Status = 'loading' | 'success' | 'notFound' | 'error';

const RECIPE_ENDPOINT = '/api/recipe';
const FAVOURITES_ENDPOINT = '/api/recipe/favourite';

function toList(value?: string | string[]): string[] {
  if (!value) return [];
  if (Array.isArray(value)) return value.map((s) => s.trim()).filter(Boolean);
  const byLine = value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  if (byLine.length > 1) return byLine;
  return value.split(',').map((s) => s.trim()).filter(Boolean);
}

export default function RecipePage() {
  const { id } = useParams<{ id: string }>();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [status, setStatus] = useState<Status>('loading');
  const [saved, setSaved] = useState(false);
  const [have, setHave] = useState<Set<number>>(new Set()); // ticked ingredients

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();

    async function loadRecipe() {
      try {
        const res = await fetch(`${RECIPE_ENDPOINT}/${id}`, {
          signal: controller.signal,
          credentials: 'include',
        });

        if (res.status === 404 || res.status === 400) {
          setStatus('notFound');
          return;
        }
        if (!res.ok) throw new Error();

        const data = await res.json();
        const found: Recipe = data.recipe ?? data;
        setRecipe(found);
        setSaved(Boolean(found.isFavourite));
        setStatus('success');
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setStatus('error');
      }
    }

    loadRecipe();
    return () => controller.abort();
  }, [id]);

  function toggleHave(index: number) {
    setHave((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  // Adjust the URL/methods to match your favourites API.
  async function toggleSaved() {
    const wasSaved = saved;
    setSaved(!wasSaved); // optimistic
    try {
      const res = await fetch(`${FAVOURITES_ENDPOINT}/${id}`, {
        method: wasSaved ? 'DELETE' : 'POST',
        credentials: 'include',
      });
      if (!res.ok) throw new Error();
    } catch {
      setSaved(wasSaved); // put it back if the request failed
    }
  }

  const diet = recipe
    ? ([
        recipe.vegetarian && 'Vegetarian',
        recipe.vegan && 'Vegan',
        recipe.halal && 'Halal',
        recipe.glutenFree && 'Gluten free',
        recipe.dairyFree && 'Dairy free',
      ].filter(Boolean) as string[])
    : [];

  const ingredients = toList(recipe?.ingredients);
  const steps = toList(recipe?.steps);
  const prep = recipe?.prepTime ?? 0;
  const cook = recipe?.cookTime ?? 0;
  const totalTime = prep + cook;

  return (
    <>
      <div id="header">
        <div id="title">
          <Link href="/">
            <img className="ph1" src="/images/SB_Logo_2.png" alt="Site logo" />
          </Link>
        </div>

        <div id="navbar">
          <div className="ddmContainer">
            <button className="ddmButton">
              Meals <i className="fa fa-caret-down"></i>
            </button>
            <div className="ddmContent">
              <Link href="/browse">Search</Link>
              <a>Trending</a>
              <a>Easy</a>
              <a>'Gourmet'</a>
            </div>
          </div>
          <div className="ddmContainer">
            <button className="ddmButton">
              Account <i className="fa fa-caret-down"></i>
            </button>
            <div className="ddmContent">
              <a>My Recipes</a>
              <Link href="/favourites">Favourite Recipes</Link>
              <Link href="/account">View Profile</Link>
              <Link href="/login">Login/Logout</Link>
              <Link href="/signup">Sign-Up</Link>
            </div>
          </div>
        </div>
      </div>

      <div id="main">
        <div className="wrap">
          {status === 'loading' && (
            <p className="message" role="status">Loading recipe...</p>
          )}

          {status === 'notFound' && (
            <p className="message">
              We couldn’t find that recipe. <Link href="/favourites">Back to your favourites</Link>
            </p>
          )}

          {status === 'error' && (
            <p className="message" role="alert">
              We couldn’t load this recipe. Please try again.
            </p>
          )}

          {status === 'success' && recipe && (
            <>
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <Link href="/browse">Meals</Link>
                <span>/</span>
                <Link href="/favourites">Favourites</Link>
                <span>/</span>
                {recipe.rcpName}
              </nav>

              <section id="rcpHero">
                <div className="heroImage">
                  <img
                    src={recipe.image || '/images/placeholder.png'}
                    alt={recipe.rcpName}
                  />
                </div>

                <div className="heroInfo">
                  <h1 id="mainTitle">{recipe.rcpName}</h1>

                  <p className="byline">
                    {recipe.authorName ? `By ${recipe.authorName} - ` : ''}
                    {totalTime > 0 ? `${totalTime} mins` : ''}
                  </p>

                  {recipe.rcpDesc && <p id="mainDesc">{recipe.rcpDesc}</p>}

                  {diet.length > 0 && (
                    <ul className="detailTags">
                      {diet.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  )}

                  <div className="detailStats">
                    {totalTime > 0 && (
                      <div className="stat">
                        <strong>{totalTime} mins</strong>
                        <span>Total time</span>
                      </div>
                    )}
                    {recipe.servings !== undefined && (
                      <div className="stat">
                        <strong>
                          {recipe.servings} {recipe.servings === 1 ? 'person' : 'people'}
                        </strong>
                        <span>Serves</span>
                      </div>
                    )}
                  </div>

                  <button
                    id="saveButton"
                    className={saved ? 'saved' : ''}
                    onClick={toggleSaved}
                    aria-pressed={saved}
                  >
                    {saved ? '★ Saved' : '☆ Save recipe'}
                  </button>
                </div>
              </section>

              <div className="tabs">
                <div>
                  <a href="#ingredients">Ingredients</a>
                  <a href="#steps">Method</a>
                </div>
                {recipe.likes !== undefined && (
                  <span className="likes">{recipe.likes} likes</span>
                )}
              </div>

              <section id="rcpBody">
                <aside id="ingredients">
                  <h2>Ingredients</h2>
                  <p className="hint">Tick off what you already have</p>

                  {ingredients.length === 0 ? (
                    <p>No ingredients listed.</p>
                  ) : (
                    <ul>
                      {ingredients.map((item, i) => (
                        <li key={i}>
                          <label className={have.has(i) ? 'have' : ''}>
                            <input
                              type="checkbox"
                              checked={have.has(i)}
                              onChange={() => toggleHave(i)}
                            />
                            <span>{item}</span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  )}

                  {recipe.allergens && (
                    <p className="detailAllergens">Contains: {recipe.allergens}</p>
                  )}
                </aside>

                <div id="steps">
                  <h2>Let’s cook.</h2>
                  <p className="hint">
                    {prep} min prep + {cook} min cooking
                  </p>

                  {recipe.tip && <p className="tip">{recipe.tip}</p>}

                  {steps.length === 0 ? (
                    <p>No steps added yet.</p>
                  ) : (
                    <ol className="stepList">
                      {steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  )}

                  {steps.length > 0 && <p className="done">All done. Enjoy!</p>}
                </div>
              </section>
            </>
          )}
        </div>
      </div>

      <div id="footer">This is a footer</div>
    </>
  );
}