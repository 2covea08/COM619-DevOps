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

## Project Management

![Trello Board Initial Version](pictures/initial_trello.png)

### Approach
We managed the project with a **Trello Kanban board** and an **agile, iterative approach** (short sprints with a regular team check-in). Kanban was chosen over a heavier framework because the team is small, the timeframe is short, and the board gives everyone an at-a-glance view of who is doing what.

### Board structure
The initial structure of the Trello board (image above) used the columns **To Do → Doing → Done**. Alongside these columns were **References** and **Things To Learn**. A new task is placed into the **To Do** column and assigned to a member of the team. When the member would start the task it is moved into **Doing**, and when it's completed it would be placed in the **Done** column.

In the final version of the Trello board (see Evaluation), we used the columns **To Do → Doing → Done** as well as **Issues**, **Things To Learn**, **Photo Evidence**, and **Services**. **Photo Evidence** contains snippets of code for use as proof (e.g. successful and unsuccessful testing). **Services** contains a list of all the services used while creating/maintaining the website.

### Planning and prioritisation
- The assessment's suggested features were broken into **user stories** (e.g. "As a guest, I can browse recipes with thumbnails") and placed in the backlog.
- Stories were prioritised using a **MoSCoW** approach. *Must have*: browsing, registration/login, recipe CRUD, privacy settings. *Should have*: likes, favourites, comments. *Could have*: dark mode, unit preferences, profile picture. This ensured a working, deployable core early, with extras added as time allowed.
- Each card had an assignee, a short acceptance criterion, and where useful a label (frontend, backend, DevOps, documentation).

### Roles and division of work
Roles reflected individual strengths (see Contributors): Ethan and Zac focused on the frontend, Ash worked across the stack and owned much of the backend and pipeline setup, and Layne took responsibility for the report and documentation. Roles were not rigid; members picked up cards outside their area when needed, and pairing was used for harder problems.

### Communication
The team used a dedicated WhatsApp group chat for day-to-day communication. With every message being timestamped and attributed to its sender, the group chat gives us a searchable record of who said what and when, making it easy to keep track of decisions and agree on responsibilities.

### Evaluation
The board made blockers visible quickly and avoided duplicated work. Weaknesses are covered in the reflection below (e.g. initial estimates were optimistic and the board was sometimes updated late).

![Trello Board Final Version](pictures/final_trello.png)

---

## DevOps Workflow (*Justify DevOps workflow followed*)


## Reflection/Future Work (*Honest, reflective account of overall process*)
