"use client";
import { resumePluginState } from "next/dist/build/build-context";
import { useState, useEffect, useRef } from "react";
import { ReactFormState } from "react-dom/client";
import { useRouter } from "next/navigation";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export default function Browse() {
    const router = useRouter()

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

    const [steps, setSteps] = useState([{ stepNum: 1, instruction: "" }])
    const [submitted, setSubmitted] = useState(false)

    const [imageFile, setImageFile] = useState<File | null>(null)
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const fileInputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        return () => { if (previewUrl) URL.revokeObjectURL(previewUrl) }
    }, [previewUrl])

    const fileChosenHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        e.target.value = ""
        if (!file) return
        if (!["image/jpeg", "image/png"].includes(file.type)) {
            alert("Please use a JPG or PNG")
            return
        }
        if (file.size > MAX_IMAGE_SIZE) {
            alert("Images can not be over 5MB")
            return
        }
        setImageFile(file)
        setPreviewUrl(URL.createObjectURL(file))
    }

    const removePhotoHandler = () => {
        setImageFile(null)
        setPreviewUrl(null)
    }

    const addStepHandler = () => {
        setSteps([...steps, { stepNum: steps.length + 1, instruction: "" }])
    }

    const stepChangeHandler = (index: number, value: string) => {
        const updateSteps = [...steps]
        updateSteps[index].instruction = value
        setSteps(updateSteps)
    }

    const submitHandler = async (isPrivate: boolean) => {
        if (!isPrivate && !agreement) {
            alert("Please accept the terms and conditions.")
            return
        }
        if (!imageFile) {
            alert("Please add a recipe photo.")
            return
        }

        setSubmitted(true)

        try {
            const form = new FormData()
            form.append("file", imageFile)
            const upload = await fetch("/api/recipe/image", { method: "POST", body: form })
            const image = await upload.json()
            if (!upload.ok) {
                throw new Error(image.message || "Could not upload image.")
            }

            const data = {
                rcpName: rcpTitle,
                rcpDesc,
                image,
                vegetarian,
                vegan,
                halal,
                glutenFree: glutenfree,
                dairyFree: dairyfree,
                prepTime: Number(prepTime) || 0,
                cookTime: Number(cookTime) || 0,
                servings: Number(servings) || 0,
                allergens,
                ingredients,
                private: isPrivate,
                steps
            }

            const response = await fetch("/api/recipe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            })
            const result = await response.json()
            if (!response.ok) {
                throw new Error(result.message || "Failed to POST.")
            }
            alert(result.message)
            router.push(`/recipedetails/${result.rcpId}`)
        } catch (error) {
            console.error("POST error: ", error)
            alert(error instanceof Error ? error.message : "Could not save recipe.")
        } finally {
            setSubmitted(false)
        }
    }

    return(
        <div id="main" className="createMain">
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
                            {previewUrl && <img className="ph" src={previewUrl} alt="Recipe preview" />}
                        </div>
                        <input ref={fileInputRef} type="file" accept="image/png,image/jpeg" hidden onChange={fileChosenHandler} />
                        <button type="button" onClick={() => fileInputRef.current?.click()}>
                            {imageFile ? "Change Photo" : "Add Photo"}
                        </button>
                        <button type="button" onClick={removePhotoHandler}>Remove Photo</button>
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
                        {steps.map((step, index) => (
                            <div key={index} className="stepItem">
                                <h3>Step {step.stepNum}</h3>
                                {/* <div id="stpImgContainer">
                                    <img className="ph" src="images/placeholder.png" alt="Placeholder image."></img>
                                </div>
                                <button>Upload Image</button> */}
                                <textarea className="step" name="step" onChange={(e) => stepChangeHandler(index, e.target.value)}></textarea>
                            </div>
                                           
                        ))}   
                    </div>
                    <button type="button" id="addStp" onClick={addStepHandler}>Add Step</button>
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
                        <button 
                            type="button" 
                            disabled={submitted} 
                            onClick={() => submitHandler(true)}
                        >
                            Save Draft
                        </button>
                        <button 
                            type="button" 
                            disabled={submitted} 
                            onClick={() => submitHandler(false)}
                        >
                            {submitted ? "Saving..." : "Publish Recipe"}
                        </button>
                    </div>
                </div>
            </div>
        </div>        
    )
}