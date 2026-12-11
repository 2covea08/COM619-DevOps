"use client";
import { useEffect, useRef, useState } from "react";
import { usePreferences, type ProfileImage } from "@/app/components/PreferencesProvider";
import { DEFAULT_IMAGE_URL } from "@/lib/defaultImage";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024

export default function Account() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [account, setAccount] = useState({ displayUsername: "", name: "" })
    const [bio, setBio] = useState("");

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

    useEffect(() => {
        async function loadAccount() {
            const res = await fetch ("/api/preferences", { cache: "no-store" });
            if (!res.ok) return;
            const data = await res.json();
            setAccount({ displayUsername: data.displayUsername, name: data.name});
            setName(data.displayUsername);
            setEmail(data.email);
        }
        loadAccount().catch(console.error);
    }, []);

    const showName = account.displayUsername || account.name;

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
                    setProfileStatus(err?.message ?? "Could not upload image");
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
            if (!ok) {
                setProfileStatus("Could not save profile");
                return;
            }

            if (name.trim() === account.displayUsername) {
                setProfileStatus("Profile saved");
                return;
            }

            const res = await fetch("/api/preferences", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ displayUsername: name.trim() }),
            });
            const data = await res.json().catch(() => null);
            if (!res.ok) {
                setProfileStatus(data?.message ?? "Could not save name");
                return;
            }

            setAccount({ displayUsername: data.displayUsername, name: data.name })
            setName(data.displayUsername)
            setProfileStatus("Profile saved");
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
                    <h1 className="title" id="mainName">Good to see you, {showName}!</h1>
                    <p className="decription">Keep your profile fresh, tune your cooking preferences and manage the recipes you share with student cooks.</p>
                </div>
                
                <div id="tbRight">
                    <div id="user">
                        <img src={displayImage} alt="Your profile picture"></img>
                        <h2 id="secondName">{showName}</h2>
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
                                <input type="text" id="nameIn" name="nameIn" value={name} maxLength={30} onChange={(e) => setName(e.target.value)}></input>
                            </div>
                            <div id="email">
                                <label htmlFor="emailIn">Email</label>
                                <input type="email" id="emailIn" name="emailIn" value={email} readOnly></input>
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
                        <div id="kitchen">
                            <h3>Global preferences</h3>
                            <input type="checkbox" id="darkMode" name="darkMode" checked={darkMode} onChange={(e) => setDarkMode(e.target.checked)}></input>
                            <label htmlFor="darkMode">Dark Mode</label>
                            <br/>
                            <input type="checkbox" id="units" name="units" checked={units} onChange={(e) => setUnits(e.target.checked)}></input>
                            <label htmlFor="units">Units</label>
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
                    <p className="decription">Review performance, update a published recipe or pick up a draft exactly where you left it.</p>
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