"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export default function EditPage() {
    return (
        <Suspense fallback={<p>Loading recipe...</p>}>
            <EditRecipe />
        </Suspense>
    )
}

function EditRecipe() {
    const { rcpId } = useParams<{ rcpId: string }>();
    const router = useRouter();

    const [loaded, setLoaded] = useState(false);
    const [loadError, setLoadError] = useState("");

    const [rcpTitle, setRcpTitle] = useState("");
    const [rcpDesc, setRcpDesc] = useState("");

    const [vegetarian, setVegetarian] = useState(false);
    const [vegan, setVegan] = useState(false);
    const [halal, setHalal] = useState(false);
    const [glutenfree, setGlutenFree] = useState(false);
    const [dairyfree, setDairyFree] = useState(false);

    const [prepTime, setPrepTime] = useState("");
    const [cookTime, setCookTime] = useState("");
    const [servings, setServings] = useState("");
    const [allergens, setAllergens] = useState("");
    const [ingredients, setIngredients] = useState("");

    const [agreement, setAgreement] = useState(false);

    const [steps, setSteps] = useState([{ stepNum: 1, instruction: "" }]);
    const [submitted, setSubmitted] = useState(false);

    const [savedImageUrl, setSavedImageUrl] = useState<string | null>(null);
    const [removeImage, setRemoveImage] = useState(false);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const displayImage = previewUrl ?? (removeImage ? null : savedImageUrl);

    useEffect(() => {
        async function loadRecipe() {
            const res = await fetch(`/api/recipe?rcpId=${encodeURIComponent(rcpId)}`, { cache: "no-store" });
            const data = await res.json().catch(() => null);
            if (!res.ok) {
                setLoadError(data?.message ?? "Could not load recipe");
                return;
            }

            const r = data.result;
            setRcpTitle(r.rcpName ?? "");
            setRcpDesc(r.rcpDesc ?? "");
            setVegetarian(!!r.vegetarian);
            setVegan(!!r.vegan);
            setHalal(!!r.halal);
            setGlutenFree(!!r.glutenFree);
            setDairyFree(!!r.dairyFree);
            setPrepTime(String(r.prepTime ?? ""));
            setCookTime(String(r.cookTime ?? ""));
            setServings(String(r.servings ?? ""));
            setAllergens(r.allergens ?? "");
            setIngredients(r.ingredients ?? "");
            setAgreement(r.private === false);
            setSavedImageUrl(r.image?.url ?? null);
            setImageFile(null);
            setPreviewUrl(null);
            setRemoveImage(false);

            if (data.steps?.length) {
                const sorted = [...data.steps].sort((a, b) => a.stepNum - b.stepNum);
                setSteps(sorted.map((s) => ({ stepNum: s.stepNum, instruction: s.instruction })));
            } else {
                setSteps([{ stepNum: 1, instruction: "" }]);
            }
            setLoaded(true);
        }

        loadRecipe().catch((err) => {
            console.error(err);
            setLoadError("Could not load recipe");
        });
    }, [rcpId]);

    useEffect(() => {
        return () => { if (previewUrl) URL.revokeObjectURL(previewUrl); };
    }, [previewUrl]);

    const addStepHandler = () => {
        setSteps([...steps, { stepNum: steps.length + 1, instruction: "" }])
    }

    const stepChangeHandler = (index: number, value: string) => {
        setSteps(steps.map((step, i) => i === index ? { ...step, instruction: value } : step))
    }

    const fileChosenHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        e.target.value = "";
        if (!file) return;
        if (!["image/jpeg", "image/png"].includes(file.type)) {
            alert("Please choose a JPG or PNG");
            return;
        }
        if (file.size > MAX_IMAGE_SIZE) {
            alert("Image too big");
            return;
        }
        setImageFile(file);
        setPreviewUrl(URL.createObjectURL(file));
        setRemoveImage(false);
    };

    const removePhotoHandler = () => {
        setImageFile(null);
        setPreviewUrl(null);
        setRemoveImage(true);
    };

    const submitHandler = async (isPrivate: boolean) => {
        if (!isPrivate && !agreement) {
            alert("Please accept the terms and conditions.")
            return
        }
        if (removeImage && !imageFile) {
            alert("Please add a recipe photo.")
            return
        }
        if (steps.some((step) => !step.instruction.trim())) {
            alert("Please fill in every step.")
            return
        }

        setSubmitted(true)

        try {
            let image: { url: string; publicId: string } | undefined

            if (imageFile) {
                const form = new FormData()
                form.append("file", imageFile)
                const upload = await fetch("/api/recipe/image", { method: "POST", body: form })
                const uploadData = await upload.json()
                if (!upload.ok) {
                    throw new Error(uploadData.message || "Could not upload image.")
                }
                image = uploadData
            }

            const data = {
                rcpId,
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
                servings: Number(servings) || 1,
                allergens: allergens || "No allergens specified",
                ingredients,
                private: isPrivate,
                steps
            }

            const response = await fetch("/api/recipe", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            })
            const result = await response.json()
            if (!response.ok) {
                throw new Error(result.message || "Failed to update.")
            }

            alert(result.message)
            router.push("/account")
        } catch (error) {
            console.error("PATCH error: ", error)
            alert(error instanceof Error ? error.message : "Could not update recipe.")
        } finally {
            setSubmitted(false)
        }
    }

    if (loadError) return <p>{loadError}</p>
    if (!loaded) return <p>Loading recipe...</p>

    return (
        <div id="main" className="createMain">
            <div className="section">
                <p className="sectSub">From Your Student Kitchen</p>
                <h1 className="sectTitle">Edit your recipe.</h1>
                <p className="sectDesc">Update the details, photo or method, then save your changes.</p>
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
                            {displayImage && <img className="ph" src={displayImage} alt="Recipe preview" />}
                        </div>
                        <input ref={fileInputRef} type="file" accept="image/png,image/jpeg" hidden onChange={fileChosenHandler} />
                        <button type="button" onClick={() => fileInputRef.current?.click()}>
                            {displayImage ? "Change Photo" : "Add Photo"}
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
                        <h4>Dietary Information - Select All That Apply</h4>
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
                        <input type="text" id="allerIn" name="allerIn" value={allergens} onChange={(e) => setAllergens(e.target.value)}></input>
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
                    <textarea id="ingList" name="ingList" rows={10} cols={70} value={ingredients} onChange={(e) => setIngredients(e.target.value)}></textarea>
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
                                <textarea className="step" name="step" value={step.instruction} onChange={(e) => stepChangeHandler(index, e.target.value)}></textarea>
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
                    <input type="checkbox" id="t&c" name="t&c" checked={agreement} onChange={(e) => setAgreement(e.target.checked)}></input>
                    <label htmlFor="t&c">This is my recipe and photo. I’ve checked the ingredients, allergens and cooking instructions, and agree to the community guidelines.</label>
                    <div id="s5buttons">
                        <button type="button" disabled={submitted} onClick={() => submitHandler(false)}>
                            {submitted ? "Saving..." : "Publish Changes"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
