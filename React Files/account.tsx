"use client";
import { useState } from "react";
import { ReactFormState } from "react-dom/client";

// const [query, setQuery] = useState(""); - Required
// const [query, setQuery] = useState("" | null); - can be empty
// const [query, setQuery] = useState(flase); - tick boxes

export default function Account() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [bio, setBio] = useState<string | null>(null);

    const [vegetarian , setVegetarian] = useState(false);
    const [vegan , setVegan ] = useState(false);
    const [halal , setHalal ] = useState(false);
    const [glutenfree, setGlutenFree] = useState(false);
    const [dairyfree, setDairyFree] = useState(false);

    const [hob , setHob] = useState(false);
    const [microwave , setMicrowave] = useState(false);
    const [oven , setOven] = useState(false);
    const [blender, setBlender] = useState(false);

    const [prs , setPrs] = useState(false);
    const [emails , setEmails] = useState(false);
    const [activity, setActivity] = useState(false);  

    return(
        <div id="main">
            <div id="statsSect">
                <div id="tbLeft">
                    <p className="subtitle">Your Student Kitchen</p>
                    <h1 className="title">Good to see you, *Insert User First Name Here*!</h1>
                    <p className="decription">Keep your profile fresh, tune your cooking preferences and manage the recipes you share with student cooks.</p>
                </div>
                
                <div id="tbRight">
                    <div id="user">
                        <img id="profileImage" src="images/pfpplaceholder.png" alt="Profile Image Placeholder"></img>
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
                            <img id="profileImage" src="images/pfpplaceholder.png" alt="Profile Image Placeholder"></img>
                            <div id="pfpTitle">
                                <h4>Profile picture</h4>
                                <p>Use a clear JPG or PNG. Square photos work best, up to 5 MB.</p>
                            </div> 
                        </div>
                        
                        <div id="pfpOptions">
                            <button id="upload">Upload photo</button>
                            <button id="remove">Remove photo</button>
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
                            <textarea id="bioIn" name="bioIn" rows={10} cols={70}  value={bio ?? ""} onChange={(e) => setBio(e.target.value)}></textarea>
                        </div>
                        
                        <div id="save">
                            <button id="saveProfile">Save changes</button>
                        </div>
                            
                    </div>
                </div>
            </div>

            <div id="preferences">
                <div className="sectHead">
                    <p className="subtitle">Make it yours</p>
                    <h1 className="title">Golbal preferences</h1>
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
                            <h3>Kitchen access</h3>
                            <input type="checkbox" id="hob" name="hob" checked={hob} onChange={(e) => setHob(e.target.checked)}></input>
                            <label htmlFor="hob">Hob</label>
                            <input type="checkbox" id="microwave" name="microwave" checked={microwave} onChange={(e) => setMicrowave(e.target.checked)}></input>
                            <label htmlFor="microwave">Microwave</label>
                            <input type="checkbox" id="oven" name="oven" checked={oven} onChange={(e) => setOven(e.target.checked)}></input>
                            <label htmlFor="oven">Oven</label>
                            <input type="checkbox" id="blender" name="blender" checked={blender} onChange={(e) => setBlender(e.target.checked)}></input>
                            <label htmlFor="blender">Blender</label>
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

                        const [prs , setPrs] = useState(false);
                        const [emails , setEmails] = useState(false);
                        const [activity, setActivity] = useState(false);  

                    <div id="prefSave">
                        <button id="savePreferences">Save preferences</button>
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