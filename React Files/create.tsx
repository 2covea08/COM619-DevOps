"use client";
import { useState } from "react";
import { ReactFormState } from "react-dom/client";

// const [query, setQuery] = useState(""); - Required
// const [query, setQuery] = useState("" | null); - can be empty
// const [query, setQuery] = useState(flase); - tick boxes
// https://www.w3schools.com/react/react_forms_checkbox.asp
// https://react.dev/reference/react-dom/components/input

export default function Browse() {
    const [rcpTitle, setRcpTitle] = useState("");
    const [rcpDesc, setRcpDesc] = useState("");

    const [vegetarian , setVegetarian] = useState(false);
    const [vegan , setVegan ] = useState(false);
    const [halal , setHalal ] = useState(false);
    const [glutenfree, setGlutenFree] = useState(false);
    const [dairyfree, setDairyFree] = useState(false);

    const [prepTime, setPrepTime] = useState("");
    const [cookTime, setCookTime] = useState("");
    const [servings, setServings] = useState("");
    const [allergens, setAllergens] = useState<string | null>(null);
    const [ingredients, setingredients] = useState("");

    const [agreement, setSetAgreement] = useState(false);

    return(
        <div id="main">
            <div className="section">
                <p className="sectSub">From Your Student Kitchen</p>
                <h1 className="sectTitle">Create a student recipe.</h1>
                <p className="sectDesc">Share the meal that gets you through the week. Simple ingredients, a small budget and a little kitchen know-how.</p>
            </div>
            
            <div className="section">
                <p className="sectSub">1 - The Basics</p>
                <h2 className="sectTitle">Give your recipe a little personality.</h2>
                <p className="sectDesc">A clear name, a short story and a photo of the finished meal.</p>
                <div id="stage1">
                    <div id="basicsInputs">
                        <div id="rcpName">
                            <label htmlFor="titleIn">Recipe Title*</label> 
                            <input type="text" id="titleIn" name="titleIn" value={rcpTitle} onChange={(e) => setRcpTitle(e.target.value)}></input>
                            <p>Keep it clear and easy to find.</p>
                        </div>

                        <div id="rcpDesc">
                            <label htmlFor="descIn">Short Description*</label> 
                            <input type="text" id="descIn" name="descIn" value={rcpDesc} onChange={(e) => setRcpDesc(e.target.value)}></input>
                            <p>Tell students what makes this meal worth making.</p>
                        </div>
                    </div>
                    <div id="rcpPhoto">
                        <p>Recipe Photo*</p>
                        <div className="imgContainer">
                            <img className="ph" src="images/placeholder.png" alt="Placeholder image."></img>
                        </div>
                        <button>Change Photo</button>
                        <button>Remove Photo</button>
                    </div>
                </div>
            </div>

            <div className="section">
                <p className="sectSub">2 - Recipe Details</p>
                <h2 className="sectTitle">Small budget. Simple kit.</h2>
                <p className="sectDesc">Help students find a meal that fits their time, kitchen and dietary needs.</p>
                <div id="stage2">
                    <div id="diet">
                        <h4>Dietary Infromation - Select All That Apply</h4>
                        <div id="dietTick">
                            <input type="checkbox" id="vegetarian" name="vegetarian" checked={vegetarian} onChange={(e) => setVegetarian(e.target.checked)}></input>
                            <label htmlFor="vegetarian">Vegetarian</label>
                            <input type="checkbox" id="vegan" name="vegan" checked={vegan} onChange={(e) => setVegan(e.target.checked)}></input>
                            <label htmlFor="vegan">Vegan</label>
                            <input type="checkbox" id="halal" name="halal" checked={halal} onChange={(e) => setHalal(e.target.checked)}></input>
                            <label htmlFor="halal">Halal</label>
                            <input type="checkbox" id="glutenfree" name="glutenfree" checked={glutenfree} onChange={(e) => setGlutenFree(e.target.checked)}></input>
                            <label htmlFor="glutenfree">Gluten-free</label>
                            <input type="checkbox" id="dairyfree" name="dairyfree" checked={dairyfree} onChange={(e) => setDairyFree(e.target.checked)}></input>
                            <label htmlFor="dairyfree">Dairy-free</label>
                        </div>
                    </div>
                    <div id="stats">
                        <div id="prep">
                            <label htmlFor="prepIn">Prep Time*</label> 
                            <input type="text" id="prepIn" name="prepIn" value={prepTime} onChange={(e) => setPrepTime(e.target.value)}></input>
                        </div>
                        <div id="cook">
                            <label htmlFor="cookIn">Cook Time*</label> 
                            <input type="text" id="cookIn" name="cookIn" value={cookTime} onChange={(e) => setCookTime(e.target.value)}></input>
                        </div>
                        <div id="serve">
                            <label htmlFor="serveIn">Servings*</label> 
                            <input type="text" id="serveIn" name="serveIn" value={servings} onChange={(e) => setServings(e.target.value)}></input>
                        </div>                                
                    </div>
                    <div id="allergen">
                        <label htmlFor="allerIn">Allergens & dietary notes</label> 
                        <input type="text" id="allerIn" name="allerIn" value={allergens ?? ""} onChange={(e) => setAllergens(e.target.value)}></input>
                    </div>
                </div>
            </div>

            <div className="section">
                <p className="sectSub">3 - Ingredients</p>
                <h2 className="sectTitle">What goes in?</h2>
                <p className="sectDesc">List ingredients for 1 serving. Add quantities, useful swaps and optional extras.</p>
                <div id="stage3">
                    <label htmlFor="ingList">
                        <pre>
                            Example:
                            100g Spaghetti,
                            clove of Garlic, finely chopped
                        </pre>
                    </label>
                    <textarea id="ingList" name="ingList" rows={10} cols={70} value={ingredients} onChange={(e) => setingredients(e.target.value)}></textarea>
                </div>
            </div>

            <div className="section">
                <p className="sectSub">4 - Step-by-step Method</p>
                <h2 className="sectTitle">Show them how it’s done.</h2>
                <p className="sectDesc">One action at a time. Include timings, heat levels and how to know it’s ready.</p>
                <div id="stage4">
                    <pre>
                        Example:
                        Boil the kettle. Pour the hot water into a saucepan and bring back to the boil on the hob.
                        Add a pinch of salt. While it heats, peel and finely chop the garlic.
                    </pre>
                    <div id="stepsContainer">
                        <h3>Step #</h3>
                        <div id="stpImgContainer">
                            <img className="ph" src="images/placeholder.png" alt="Placeholder image."></img>
                        </div>
                        <button>Upload Image</button>
                        <textarea className="step" name="step"></textarea>
                    </div>
                    <button id="addStp">Add Step</button>
                </div>
            </div>

            <div className="section">
                <p className="sectSub">5 - Ready to Share</p>
                <h2 className="sectTitle">Your next meal could be someone’s favourite.</h2>
                <p className="sectDesc">Give it a final read, then share it with the Student Bites community.</p>
                <div id="stage5">
                    <input type="checkbox" id="t&c" name="t&c" checked={agreement} onChange={(e) => setSetAgreement(e.target.checked)}></input>
                    <label htmlFor="t&c">This is my recipe and photo. I’ve checked the ingredients, allergens and cooking instructions, and agree to the community guidelines.</label>
                    <p>Not quite ready? Your draft stays private.</p>
                    <div id="s5buttons">
                        <button>Save Draft</button>
                        <button>Publish Recipe</button>
                    </div>
                </div>
            </div>
        </div>        
    )

}