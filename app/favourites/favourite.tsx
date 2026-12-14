// 'use client';



// import { useEffect, useState } from 'react';
// import Link from 'next/link';

// type Recipe = {
//   _id: string;
//   userId: string;
//   rcpName: string;
//   rcpDesc?: string;
//   vegetarian: boolean;
//   vegan: boolean;
//   halal: boolean;
//   glutenFree: boolean;
//   dairyFree: boolean;
//   prepTime: number;
//   cookTime: number;
//   servings: number;
//   allergens?: string;
//   likes: number;
//   ingredients: string;
//   authorName?: string; 
//   imagePublicId?: string;
// };

// type Status = 'loading' | 'success' | 'error';

// const FAVOURITES_ENDPOINT = '/api/recipe/favourite';
// const QUICK_SEARCHES = ['Pasta', 'Chicken', 'Rice', 'Vegetarian', 'No-cook lunch'];


// import { CldImage } from 'next-cloudinary';

// const FALLBACK_IMAGE = '/SB_Logo_2.png';

// function Thumbnail({ publicId, alt }: { publicId?: string; alt: string }) {
//   if (!publicId) {
//     return (
//       <img
//         className="ph1"
//         src={FALLBACK_IMAGE}
//         alt={alt}
//         width={400}
//         height={300}
//         style={{ objectFit: 'contain', width: '100%', height: '300px' }}
//       />
//     );
//   }

//   return (
//     <CldImage
//       className="ph1"
//       src={publicId}
//       alt={alt}
//       width={400}
//       height={300}
//       crop="fill"
//       gravity="auto"
//       style={{ objectFit: 'cover', width: '100%', height: '300px' }}
//     />
//   );
// }


// export default function FavouritesPage() {
//   const [recipes, setRecipes] = useState<Recipe[]>([]);
//   const [status, setStatus] = useState<Status>('loading');
//   const [errorMessage, setErrorMessage] = useState('');
//   const [searchInput, setSearchInput] = useState('');
//   const [query, setQuery] = useState('');

//   useEffect(() => {
//     const controller = new AbortController();

//     async function loadFavourites() {
//       try {
//         const res = await fetch(FAVOURITES_ENDPOINT, {
//           signal: controller.signal,
//           credentials: 'include',
//         });

//         if (res.status === 401) {
//           throw new Error('Please sign in to see your favourite recipes.');
//         }
//         if (!res.ok) {
//           throw new Error('We couldn’t load your favourites. Please try again.');
//         }

//         const data = await res.json();
//         setRecipes(Array.isArray(data) ? data : data.recipes ?? []);
//         setStatus('success');
//       } catch (err) {
//         if (err instanceof Error && err.name === 'AbortError') return;
//         setErrorMessage(err instanceof Error ? err.message : 'Something went wrong.');
//         setStatus('error');
//       }
//     }

//     loadFavourites();
//     return () => controller.abort();
//   }, []);

//   // Removes a recipe from favourites. Adjust the URL/method to match your API.
//   async function toggleFavourite(id: string) {
//     const previous = recipes;
//     setRecipes((current) => current.filter((r) => r._id !== id)); // optimistic
//     try {
//       const res = await fetch(`${FAVOURITES_ENDPOINT}/${id}`, {
//         method: 'DELETE',
//         credentials: 'include',
//       });
//       if (!res.ok) throw new Error();
//     } catch {
//       setRecipes(previous); // put it back if the request failed
//     }
//   }

//   function runSearch(term: string) {
//     setSearchInput(term);
//     setQuery(term.trim().toLowerCase());
//   }

//   const visibleRecipes = recipes.filter((r) => {
//     if (!query) return true;
//     const diet = [
//       r.vegetarian && 'vegetarian',
//       r.vegan && 'vegan',
//       r.halal && 'halal',
//       r.glutenFree && 'gluten free',
//       r.dairyFree && 'dairy free',
//     ]
//       .filter(Boolean)
//       .join(' ');
//     return `${r.rcpName} ${r.rcpDesc ?? ''} ${r.ingredients} ${diet}`
//       .toLowerCase()
//       .includes(query);
//   });

//   return (
//     <>
//       <div id="main">
//         <h1 id="mainTitle">Your Favorited Recipes</h1>
//         <p id="mainDesc">Your go-to meals, all in one place.</p>

//         <div id="searchContainer">
//           <label htmlFor="searchBar">Search for a recipe</label>
//           <input
//             type="search"
//             id="searchBar"
//             name="searchBar"
//             value={searchInput}
//             onChange={(e) => setSearchInput(e.target.value)}
//             onKeyDown={(e) => e.key === 'Enter' && runSearch(searchInput)}
//           />
//           <button id="searchButton" onClick={() => runSearch(searchInput)}>
//             Search
//           </button>
//         </div>

//         <div id="quickSearch">
//           {QUICK_SEARCHES.map((term, i) => (
//             <button key={term} id={`btn${i + 1}`} onClick={() => runSearch(term)}>
//               {term}
//             </button>
//           ))}
//         </div>

//         {status === 'loading' && <p className="message" role="status">Loading your recipes...</p>}
//         {status === 'error' && <p className="message" role="alert">{errorMessage}</p>}

//         {status === 'success' && recipes.length === 0 && (
//           <p className="message">
//             You haven’t favourited any recipes yet. <Link href="/browse">Browse recipes</Link>
//           </p>
//         )}

//         {status === 'success' && recipes.length > 0 && visibleRecipes.length === 0 && (
//           <p className="message">No favourites match “{searchInput}”.</p>
//         )}

//         <div id="rcpContainer">
//           {visibleRecipes.map((recipe) => (
//             <div className="recipe" key={recipe._id}>
//               <div className="imgContainer">
//                 <Thumbnail publicId={recipe.imagePublicId} alt={recipe.rcpName} />
//               </div>
//               <div className="info">
//                 <button onClick={() => toggleFavourite(recipe._id)}>☆ Saved</button>
//                 <h2>
//                   <Link href={`/recipes/${recipe._id}`}>{recipe.rcpName}</Link>
//                 </h2>
//                 <p>
//                   {recipe.authorName ? `By ${recipe.authorName} - ` : ''}
//                   {recipe.prepTime + recipe.cookTime} mins - serves {recipe.servings}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div id="footer">This is a footer</div>
//     </>
//   );
// }

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';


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
  authorName?: string; // optional: only if your API adds it
};

type Status = 'loading' | 'success' | 'error';

const FAVOURITES_ENDPOINT = '/api/recipe/favourite';
const QUICK_SEARCHES = ['Pasta', 'Chicken', 'Rice', 'Vegetarian', 'No-cook lunch'];

export default function FavouritesPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadFavourites() {
      try {
        const res = await fetch(FAVOURITES_ENDPOINT, {
          signal: controller.signal,
          credentials: 'include',
        });

        if (res.status === 401) {
          throw new Error('Please sign in to see your favourite recipes.');
        }
        if (!res.ok) {
          throw new Error('We couldn’t load your favourites. Please try again.');
        }

        const data = await res.json();
        setRecipes(Array.isArray(data) ? data : data.recipes ?? []);
        setStatus('success');
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setErrorMessage(err instanceof Error ? err.message : 'Something went wrong.');
        setStatus('error');
      }
    }

    loadFavourites();
    return () => controller.abort();
  }, []);

  // Removes a recipe from favourites. Adjust the URL/method to match your API.
  async function toggleFavourite(id: string) {
    const previous = recipes;
    setRecipes((current) => current.filter((r) => r._id !== id)); // optimistic
    try {
      const res = await fetch(`${FAVOURITES_ENDPOINT}/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error();
    } catch {
      setRecipes(previous); // put it back if the request failed
    }
  }

  function runSearch(term: string) {
    setSearchInput(term);
    setQuery(term.trim().toLowerCase());
  }

  const visibleRecipes = recipes.filter((r) => {
    if (!query) return true;
    const diet = [
      r.vegetarian && 'vegetarian',
      r.vegan && 'vegan',
      r.halal && 'halal',
      r.glutenFree && 'gluten free',
      r.dairyFree && 'dairy free',
    ]
      .filter(Boolean)
      .join(' ');
    return `${r.rcpName} ${r.rcpDesc ?? ''} ${r.ingredients} ${diet}`
      .toLowerCase()
      .includes(query);
  });

  return (
    <>
    
      <div id="main">
        <p id="mainSub">SAVED FOR LATER</p>
        <h1 id="mainTitle">Your Favorited Recipes</h1>
        <p id="mainDesc">Your go-to meals, all in one place.</p>

        <div id="searchContainer">
          <label htmlFor="searchBar">Search for a recipe</label>
          <input
            type="search"
            id="searchBar"
            name="searchBar"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && runSearch(searchInput)}
          />
          <button id="searchButton" onClick={() => runSearch(searchInput)}>
            Search
          </button>
        </div>

        <div id="quickSearch">
          {QUICK_SEARCHES.map((term, i) => (
            <button key={term} id={`btn${i + 1}`} onClick={() => runSearch(term)}>
              {term}
            </button>
          ))}
        </div>

        {status === 'loading' && <p className="message" role="status">Loading your recipes...</p>}
        {status === 'error' && <p className="message" role="alert">{errorMessage}</p>}

        {status === 'success' && recipes.length === 0 && (
          <p className="message">
            You haven’t favourited any recipes yet. <Link href="/browse">Browse recipes</Link>
          </p>
        )}

        {status === 'success' && recipes.length > 0 && visibleRecipes.length === 0 && (
          <p className="message">No favourites match “{searchInput}”.</p>
        )}

        <div id="rcpContainer">
          {visibleRecipes.map((recipe) => (
            <div className="recipe" key={recipe._id}>
              <div className="imgContainer">
                <img className="ph1" src="/images/placeholder.png" alt={recipe.rcpName} />
              </div>
              <div className="info">
                <button onClick={() => toggleFavourite(recipe._id)}>☆ Saved</button>
                <h2>
                  <Link href={`/recipes/${recipe._id}`}>{recipe.rcpName}</Link>
                </h2>
                <p>
                  {recipe.authorName ? `By ${recipe.authorName} - ` : ''}
                  {recipe.prepTime + recipe.cookTime} mins - serves {recipe.servings}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div id="footer">This is a footer</div>
    </>
  );
}