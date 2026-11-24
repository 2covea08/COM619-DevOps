"use client";
import { useState } from "react";
import { ReactFormState } from "react-dom/client";

// const [query, setQuery] = useState(""); - Required
// const [query, setQuery] = useState("" | null); - can be empty
// const [query, setQuery] = useState(flase); - tick boxes
// https://www.w3schools.com/react/react_forms_checkbox.asp
// https://react.dev/reference/react-dom/components/input

export default function Browse() {
    function handleSubmit(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        fetch('/an-api', {method: form.method, body: formData});
        const formJson = Object.fromEntries(formData.entries());
        console.log(formData)
    }
    
    const handleChange = (e) => {
        const target = e.target;
        const value = target.type === 'checkbox' ? target.checked : target.value;
        const name = target.name;
        setDietary(values => ({...values, [name]: value}));
        setAgreement(values => ({...values, [name]: value}));
    }

    const [rcpTitle, setRcpTitle] = useState("");
    const [rcpDesc, setRcpDesc] = useState("");

    const[dietary, setDietary] = useState({});

    const [prepTime, setPrepTime] = useState("");
    const [cookTime, setCookTime] = useState("");
    const [servings, setServings] = useState("");
    const [allergens, setSllergens] = useState("" | null);
    const [ingredients, setingredients] = useState("");

    const [agreement, setAgreement] = useState({})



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
                            <input type="checkbox" name="vegitarian" defaultChecked={false} checked={dietary.vegitarian} onChange={handleChange}></input>
                            <label htmlFor="dp1">Vegetarian</label>
                            <input type="checkbox" name="vegan" defaultChecked={false} checked={dietary.vegan} onChange={handleChange}></input>
                            <label htmlFor="dp2">Vegan</label>
                            <input type="checkbox" name="halal" defaultChecked={false} checked={dietary.halal} onChange={handleChange}></input>
                            <label htmlFor="dp3">Halal</label>
                            <input type="checkbox" name="glutenfree" defaultChecked={false} checked={dietary.glutenfree} onChange={handleChange}></input>
                            <label htmlFor="dp4">Gluten-free</label>
                            <input type="checkbox" name="dairyfree" defaultChecked={false} checked={dietary.dairyfree} onChange={handleChange}></input>
                            <label htmlFor="dp5">Dairy-free</label>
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
                        <input type="text" id="allerIn" name="allerIn" value={allergens} onChange={(e) => setSllergens(e.target.value)}></input>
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
                    <textarea id="ingList" name="ingList" rows="10" cols="70" value={ingredients} onChange={(e) => setingredients(e.target.value)}></textarea>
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
                    <input type="checkbox" name="t&c" checked={agreement.agreed} onChange={handleChange}></input>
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