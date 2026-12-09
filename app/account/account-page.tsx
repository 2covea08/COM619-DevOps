"use client";
import { useEffect, useRef, useState } from "react";
import { usePreferences, type ProfileImage } from "@/app/components/PreferencesProvider";
import { DEFAULT_IMAGE_URL } from "@/lib/defaultImage";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024

export default function Account() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [bio, setBio] = useState("");

    const [vegetarian , setVegetarian] = useState(false);
    const [vegan , setVegan ] = useState(false);
    const [halal , setHalal ] = useState(false);
    const [glutenfree, setGlutenFree] = useState(false);
    const [dairyfree, setDairyFree] = useState(false);

    const [darkMode, setDarkMode] = useState(false);
    const [units, setUnits] = useState(false);

    const [pendingFile, setPendingFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [removeImage, setRemoveImage] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [profileStatus, setProfileStatus] = useState("");
    const [prefStatus, setPrefStatus] = useState("");

    const prefs = usePreferences();
    const saveDark = useRef(prefs.darkMode);

    useEffect(() => { prefs.refresh(); }, [prefs.refresh]);

    useEffect(() => { saveDark.current = prefs.darkMode; if (prefs.loaded) setDarkMode(prefs.darkMode); }, [prefs.loaded, prefs.darkMode]);
    useEffect(() => { if (prefs.loaded) setUnits(prefs.units); }, [prefs.loaded, prefs.units]);
    useEffect(() => { if (prefs.loaded) setBio(prefs.bio); }, [prefs.loaded, prefs.bio]);

    useEffect(() => {
        return () => prefs.previewDarkMode(saveDark.current);
    }, [prefs.previewDarkMode]);

    useEffect(() => {
        return () => { if (previewUrl) URL.revokeObjectURL(previewUrl); };
    }, [previewUrl]);

    const displayImage = previewUrl ?? (removeImage ? DEFAULT_IMAGE_URL : prefs.image.url);

    function handleFileChosen(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        e.target.value = "";
        if (!file) return;
        if (!["image/jpeg", "image/png"].includes(file.type)) {
            setProfileStatus("Please choose a JPG or PNG");
            return;
        }
        if (file.size > MAX_IMAGE_SIZE) {
            setProfileStatus("Image too big");
            return;
        }
        setProfileStatus("");
        setPendingFile(file);
        setPreviewUrl(URL.createObjectURL(file));
        setRemoveImage(false);
    };

    function handleRemovePhoto() {
        setPendingFile(null);
        setPreviewUrl(null);
        setRemoveImage(true);
        setProfileStatus("");
    };

    async function handleSaveProfile() {
        setProfileStatus("Saving")
        try {
            let image: ProfileImage | null | undefined;

            if (pendingFile) {
                const form = new FormData();
                form.append("file", pendingFile);
                const res = await fetch("/api/preferences/image", { method: "POST", body: form });
                if (!res.ok) {
                    const err = await res.json().catch(() => null);
                    setPrefStatus(err?.message ?? "Could not upload image");
                    return;
                }
                image = await res.json();
            } else if (removeImage) {
                image = null;
            }

            const body: { bio: string; image?: ProfileImage | null } = { bio };
            if (image !== undefined) body.image = image;

            const ok = await prefs.savePreferences(body);
            if (ok) {
                setPendingFile(null),
                setPreviewUrl(null);
                setRemoveImage(false);
            }
            setProfileStatus(ok ? "Profile saved" : "Could not save profile");
        } catch (err) {
            console.error(err);
            setProfileStatus("Could not save profile")
        };
    };

    async function handleSavePreferences() {
        const ok = await prefs.savePreferences({ darkMode, units });
        setPrefStatus(ok ? "Preferences saved" : "Could not save preferences");
    }

    const [prs , setPrs] = useState(false);
    const [emails , setEmails] = useState(false);
    const [activity, setActivity] = useState(false);

    return(
        <div id="main" className="accountMain">
            <div id="statsSect">
                <div id="tbLeft">
                    <p className="subtitle">Your Student Kitchen</p>
                    <h1 className="title">Good to see you, *Insert User First Name Here*!</h1>
                    <p className="decription">Keep your profile fresh, tune your cooking preferences and manage the recipes you share with student cooks.</p>
                </div>
                
                <div id="tbRight">
                    <div id="user">
                        <img src={displayImage} alt="Your profile picture"></img>
                        <h2>User Display Name</h2>
                    </div>
                    <div id="stats">
                        <div id="recipe">
                            <h2>No.</h2>
                            <p>Recipes</p>
                        </div>
                        <div id="likes">
                            <h2>No.</h2>
                            <p>Likes</p>
                        </div>
                    </div>
                    
                </div>
            </div>

            <div id="profileSect">
                <div className="sectHead">
                    <p className="subtitle">Profile</p>
                    <h1 className="title">Your profile details</h1>
                    <p className="decription">This is how you appear when you publish recipes and join campus conversations.</p>
                </div>

                <div id="profile">
                    <div id="pfp">
                        <div id="pfpOverview">
                            <img id="profileImage" src={displayImage} alt="Your profile picture"></img>
                            <div id="pfpTitle">
                                <h4>Profile picture</h4>
                                <p>Use a clear JPG or PNG. Square photos work best, up to 5 MB.</p>
                            </div> 
                        </div>
                        
                        <div id="pfpOptions">
                            <input ref={fileInputRef} type="file" accept="image/png,image/jpeg" hidden onChange={handleFileChosen}></input>
                            <button id="upload" type="button" onClick={() => fileInputRef.current?.click()}>Upload photo</button>
                            <button id="remove" type="button" onClick={handleRemovePhoto}>Remove photo</button>
                        </div>
                    </div>

                    <div id="profileDetails">
                        <div id="name_email">
                            <div id="name">
                                <label htmlFor="nameIn">Name</label> 
                                <input type="text" id="nameIn" name="nameIn" value={name} onChange={(e) => setName(e.target.value)}></input>
                            </div>
                            <div id="email">
                                <label htmlFor="emailIn">Email</label>
                                <input type="text" id="emailIn" name="emailIn" value={email} onChange={(e) => setEmail(e.target.value)}></input>
                                <p>Your email stays private</p>
                            </div>
                        </div>
                        
                        <div id="bio">
                            <label htmlFor="bioIn">A short bio about yourself</label>
                            <textarea id="bioIn" name="bioIn" rows={10} cols={70} maxLength={200} value={bio} onChange={(e) => setBio(e.target.value)}></textarea>
                            <p>{bio.length}/200</p>
                        </div>
                        
                        <div id="save">
                            <button id="saveProfile" type="button" onClick={handleSaveProfile}>Save changes</button>
                            {profileStatus && <p role="status">{profileStatus}</p>}
                        </div>
                            
                    </div>
                </div>
            </div>

            <div id="preferences">
                <div className="sectHead">
                    <p className="subtitle">Make it yours</p>
                    <h1 className="title">Global preferences</h1>
                    <p className="decription">Set your defaults once. We'll use them to shape recipe suggestions across Student Bites.</p>
                </div>

                <div id="settings">
                    <div id="setLeft">
                        <div id="diet">
                            <h3>Dietary preferences</h3>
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

                        <div id="kitchen">
                            <h3>Global preferences</h3>
                            <input type="checkbox" id="darkMode" name="darkMode" checked={darkMode} onChange={(e) => setDarkMode(e.target.checked)}></input>
                            <label htmlFor="hob">Dark Mode</label>
                            <input type="checkbox" id="units" name="units" checked={units} onChange={(e) => setUnits(e.target.checked)}></input>
                            <label htmlFor="microwave">Units</label>
                        </div>
                    </div>

                    <div id="setRight">
                        <h3>Discovery & updates</h3>
                        <div className="d-u">
                            <div id="prsText">
                                <h4>Personalised recipe suggestions</h4>
                                <input type="checkbox" id="prs" name="prs" checked={prs} onChange={(e) => setPrs(e.target.checked)}></input>
                                <label htmlFor="prs">Use your saves and preferences to improve recommendations.</label>
                            </div>
                        </div>
                        <div className="d-u">
                            <div id="weeklyEmail">
                                <h4>Weekly student recipe email</h4>
                                <input type="checkbox" id="emails" name="emails" checked={emails} onChange={(e) => setEmails(e.target.checked)}></input>
                                <label htmlFor="emails">A useful Sunday recipe, campus tips and seasonal ideas.</label>
                            </div>
                        </div>
                        <div className="d-u">
                            <div id="recipeActivity">
                                <h4>Recipe activity</h4>
                                <input type="checkbox" id="activity" name="activity" checked={activity} onChange={(e) => setActivity(e.target.checked)}></input>
                                <label htmlFor="activity">Email me when someone saves or comments on my recipe.</label>
                            </div>
                        </div>
                    </div>
                    <div id="prefSave">
                        <button id="savePreferences" type="button" onClick={handleSavePreferences}>Save preferences</button>
                        {prefStatus && <p role="status">{prefStatus}</p>}
                    </div>
                </div>
            </div>

            <div id="myRecipes">
                <div className="sectHead">
                    <p className="subtitle">Your student recipes</p>
                    <h1 className="title">Recipes you’re sharing</h1>
                    <p className="decription">Review perhtmlFormance, update a published recipe or pick up a draft exactly where you left it.</p>
                </div>
                
                <div id="filter">
                    <button id="all">All recipes</button>
                    <button id="published">Published</button>
                    <button id="drafts">Drafts</button>
                </div>

                <div className="rcpContainer">
                    <div className="rcp">
                        <div className="imgContainer">
                            <img className="ph" src="images/placeholder.png" alt="Placeholder image."></img>
                        </div>

                        <div className="info">
                            <p>Status</p>
                            <h2>This is a test.</h2>
                            <p>By Test User - 10 mins - serves 2</p>
                        </div>

                        <div className="rcpStats">
                            <div className="rcpViews">
                                <h3>0</h3>
                                <p>Views</p>
                            </div>
                            <div className="rcpSaves">
                                <h3>0</h3>
                                <p>Saves</p>
                            </div>
                        </div>

                        <div className="rcpButtons">
                            <button className="editRcp">Edit recipe</button>
                        </div>
                    </div>
                </div>

                <div className="rcpContainer">
                    <div className="rcp">
                        <div className="imgContainer">
                            <img className="ph" src="images/placeholder.png" alt="Placeholder image."></img>
                        </div>

                        <div className="info">
                            <p>Status</p>
                            <h2>This is a test.</h2>
                            <p>By Test User - 10 mins - serves 2</p>
                        </div>

                        <div className="rcpStats">
                            <div className="rcpViews">
                                <h3>0</h3>
                                <p>Views</p>
                            </div>
                            <div className="rcpSaves">
                                <h3>0</h3>
                                <p>Saves</p>
                            </div>
                        </div>

                        <div className="rcpButtons">
                            <button className="editRcp">Edit recipe</button>
                        </div>
                    </div>
                </div>

                <div className="rcpContainer">
                    <div className="rcp">
                        <div className="imgContainer">
                            <img className="ph" src="images/placeholder.png" alt="Placeholder image."></img>
                        </div>

                        <div className="info">
                            <p>Status</p>
                            <h2>This is a test.</h2>
                            <p>By Test User - 10 mins - serves 2</p>
                        </div>

                        <div className="rcpStats">
                            <div className="rcpViews">
                                <h3>0</h3>
                                <p>Views</p>
                            </div>
                            <div className="rcpSaves">
                                <h3>0</h3>
                                <p>Saves</p>
                            </div>
                        </div>

                        <div className="rcpButtons">
                            <button className="editRcp">Edit recipe</button>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}