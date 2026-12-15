# COM619-DevOps

## Contributors
- Ethan Bartlett - Frontend Developer
- Zac Coles - Frontend Developer
- Layne Cleary - Writing the report
- Ash Coventry - Fullstack Developer

<ins>Deployed Version</ins>

 https://student-bites-kappa.vercel.app/

---

## Introduction

This project is a proof-of-concept **recipe-sharing web application**, built as a team to demonstrate DevOps practice across the whole software lifecycle rather than only the finished product. The application supports two user classes:

- **Guests**, who can browse public recipes (each shown with a thumbnail) and create an account.
- **Registered users**, who can manage their account (profile picture, profile details, global preferences such as dark mode and units) and manage recipes (create, update and delete their own recipes made of steps, ingredients and photos, with a public/private privacy setting). They can also like and favourite recipes, and create, update and delete their own comments.

**Tech stack:** We utilised React for developing the frontend, though it was initially written using basic HTML and CSS. We used Node.js for the backend as this set up the basics of the code for us allowing for a quicker start. For the database we used MongoDB as it was suggested to us. It also allowed for us to expand our knowledge and learn a new language. JavaScript was used end to end, as recommended in the brief, which let all four members read and review each other's code and share tooling (npm, ESLint, Jest).

**Outcomes:** We utilised the Vercel service for website deployment. This automatically updates and redeploys when a new update is pushed to the main branch in the GitHub repository. Cloudinary was used to store images as MongoDB's file size limit was too low for the images used. The library BetterAuth was used for the authentication process when signing in, allowing for smoother creation and handling of log in sessions. Upstash was used for handling ratelimit on multiple endpoints. This limits users to a certain number of requests in a timeframe, stopping users from crashing the website.

Guest users can view recipes, and view profiles of users as well as the recipes they have created. They can search for recipes using a query, as well as filter their search (e.g. "Vegan", "gluten free"). They can get a list of the most popular recipes ordered by the number of likes.

Authenticated users can create and update recipes, including adding an image to the recipe using Cloudinary. They can edit their profile, allowing them to add a profile picture, bio, and set preferences such as dark mode and preferred units. Users can like and/or favourite recipes and view their list of favourited recipes. They can also leave comments on recipes, as well as update previously made comments.

The key outcome is a repeatable, automated path from a commit on a developer's machine to a tested, deployed application, supported by lightweight but consistent team processes.

---


## Project Management (*Justify proj management/decisions (trello board)*)
![Initial Trello Board](pictures/initial_trello.png)

## DevOps Workflow (*Justify DevOps workflow followed*)


## Reflection/Future Work (*Honest, reflective account of overall process*)
