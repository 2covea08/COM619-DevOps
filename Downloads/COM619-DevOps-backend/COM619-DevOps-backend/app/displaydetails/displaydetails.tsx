'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { CldImage } from 'next-cloudinary';
import './recipedetails.css';

type Recipe = {
  _id: string;
  userId: string;
  rcpName: string;
  rcpDesc?: string;
  vegetarian: boolean;
  vegan: boolean;
  halal: boolean;
  glutenFree: boolean;
  dairyFree: boolean;
  prepTime: number;
  cookTime: number;
  servings: number;
  allergens?: string;
  likes: number;
  ingredients: string;
  instructions?: string; // optional: only if your schema has it
  authorName?: string; // optional: only if your API adds it
  imagePublicId?: string; // Cloudinary public ID
};

type Status = 'loading' | 'success' | 'error' | 'notFound';

const RECIPE_ENDPOINT = '/api/recipe'; // GET /api/recipe/:id
const FAVOURITES_ENDPOINT = '/api/recipe/favourite'; // GET list, POST/DELETE /:id
const FALLBACK_IMAGE = '/SB_Logo_2.png';

function RecipeImage({ publicId, alt }: { publicId?: string; alt: string }) {
  if (!publicId) {
    return (
      <img
        className="ph1"
        src={FALLBACK_IMAGE}
        alt={alt}
        width={600}
        height={400}
        style={{ objectFit: 'contain' }}
      />
    );
  }
  return (
    <CldImage
      className="ph1"
      src={publicId}
      alt={alt}
      width={600}
      height={400}
      crop="fill"
      gravity="auto"
      style={{ objectFit: 'cover' }}
    />
  );
}

// Ingredients/instructions are stored as one string: split on new lines, or commas for a single line.
function splitList(text?: string, allowCommas = true): string[] {
  if (!text) return [];
  const byLine = text.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  if (byLine.length > 1 || !allowCommas) return byLine;
  return text.split(',').map((s) => s.trim()).filter(Boolean);
}

export default function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [status, setStatus] = useState<Status>('loading');
  const [isSaved, setIsSaved] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [checked, setChecked] = useState<Set<number>>(new Set());

  // Load the recipe
  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();

    async function loadRecipe() {
      setStatus('loading');
      try {
        const res = await fetch(`${RECIPE_ENDPOINT}/${id}`, {
          signal: controller.signal,
          credentials: 'include',
        });
        if (res.status === 404) {
          setStatus('notFound');
          return;
        }
        if (!res.ok) throw new Error();

        const data = await res.json();
        setRecipe(data.recipe ?? data);
        setStatus('success');
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setStatus('error');
      }
    }

    loadRecipe();
    return () => controller.abort();
  }, [id]);

  // Work out whether this recipe is already in the user's favourites (ignored if signed out)
  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();

    fetch(FAVOURITES_ENDPOINT, { signal: controller.signal, credentials: 'include' })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        const list: { _id: string }[] = Array.isArray(data) ? data : data.recipes ?? [];
        setIsSaved(list.some((r) => r._id === id));
      })
      .catch(() => {});

    return () => controller.abort();
  }, [id]);

  async function toggleFavourite() {
    const wasSaved = isSaved;
    setIsSaved(!wasSaved); // optimistic
    setSaveMessage('');
    try {
      const res = await fetch(`${FAVOURITES_ENDPOINT}/${id}`, {
        method: wasSaved ? 'DELETE' : 'POST',
        credentials: 'include',
      });
      if (res.status === 401) throw new Error('Please sign in to save recipes.');
      if (!res.ok) throw new Error('We couldn’t update your favourites. Please try again.');
    } catch (err) {
      setIsSaved(wasSaved); // put it back if the request failed
      setSaveMessage(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  function toggleIngredient(index: number) {
    setChecked((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  if (status === 'loading') {
    return <p className="message" role="status">Loading recipe...</p>;
  }

  if (status === 'notFound') {
    return (
      <p className="message">
        We couldn’t find that recipe. <Link href="/browse">Browse recipes</Link>
      </p>
    );
  }

  if (status === 'error' || !recipe) {
    return (
      <p className="message" role="alert">
        We couldn’t load this recipe. Please refresh the page to try again.
      </p>
    );
  }

  const diets = [
    recipe.vegetarian && 'Vegetarian',
    recipe.vegan && 'Vegan',
    recipe.halal && 'Halal',
    recipe.glutenFree && 'Gluten free',
    recipe.dairyFree && 'Dairy free',
  ].filter(Boolean) as string[];

  const ingredients = splitList(recipe.ingredients);
  const steps = splitList(recipe.instructions, false);
  const totalTime = recipe.prepTime + recipe.cookTime;

  return (
    <>
      <div className="rcpDetail">
        {/* Row 1: image card + headline card */}
        <div className="detailRow">
          <div className="recipe">
            <div className="imgContainer">
              <RecipeImage publicId={recipe.imagePublicId} alt={recipe.rcpName} />
            </div>
            <div className="info">
              <button
                type="button"
                className="saveButton"
                onClick={toggleFavourite}
                aria-pressed={isSaved}
              >
                {isSaved ? '★ Saved' : '☆ Save'}
              </button>
              {saveMessage && <p role="alert">{saveMessage}</p>}
              <p>
                {recipe.authorName ? `By ${recipe.authorName} - ` : ''}
                {totalTime} mins - serves {recipe.servings}
              </p>
            </div>
          </div>

          <div className="recipe">
            <div className="headline">
              {diets.length > 0 && <p id="mainSub">{diets.join(', ')}</p>}
              <h1 id="mainTitle">{recipe.rcpName}</h1>
              {recipe.authorName && <p className="byLine">By {recipe.authorName}</p>}
              {recipe.rcpDesc && <p id="mainDesc">{recipe.rcpDesc}</p>}
            </div>
            <div className="info">
              <h3>Time it takes</h3>
              <p>Prep: {recipe.prepTime} mins</p>
              <p>Cook: {recipe.cookTime} mins</p>
              <p>Total: {totalTime} mins</p>
              <p>{recipe.likes} {recipe.likes === 1 ? 'like' : 'likes'}</p>
            </div>
          </div>
        </div>

        {/* Row 2: ingredients + method */}
        <div className="detailRow">
          <div className="recipe">
            <div className="panel">
              <h2>Ingredients</h2>
              {ingredients.length > 0 ? (
                ingredients.map((item, i) => (
                  <div className="ingredient" key={i}>
                    <input
                      type="checkbox"
                      id={`ingredient-${i}`}
                      checked={checked.has(i)}
                      onChange={() => toggleIngredient(i)}
                    />
                    <label
                      htmlFor={`ingredient-${i}`}
                      className={checked.has(i) ? 'done' : undefined}
                    >
                      {item}
                    </label>
                  </div>
                ))
              ) : (
                <p>No ingredients have been added for this recipe.</p>
              )}
              {recipe.allergens && (
                <p className="allergens">
                  <strong>Allergens:</strong> {recipe.allergens}
                </p>
              )}
            </div>
          </div>

          <div className="recipe">
            <div className="panel">
              <h2>Let’s cook</h2>
              {steps.length > 0 ? (
                steps.map((step, i) => (
                  <div className="step" key={i}>
                    <h3>Step {i + 1}</h3>
                    <p>{step}</p>
                  </div>
                ))
              ) : (
                <p>No method has been added for this recipe yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div id="footer">This is a footer</div>
    </>
  );
}