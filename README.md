# COM619 DevOps AE1
## Team
* Ash Coventry
* Zac Coles
* Ethan Bartlett
* Layne CLeary
## Repository
[Github Student Bites Repository](https://github.com/2covea08/COM619-DevOps)
## Deployed Site
[Vercel deployed site link](https://student-bites-kappa.vercel.app/)
## Documentation
[Trello board Kanban with progression reports, bugs to fix, and proof of work](https://trello.com/invite/b/6abf8bfbbce9e786ea11e485/ATTI5a11cf8402dac19a63769fcfaa47d765B7D9CF8B/com619-devops)
## Figma Prototype
[Figma Prototype](https://www.figma.com/design/46QuTTMmhY1dc034zqu8Gs/Prototype)
## Introduction
For this project, we created a recipe sharing web application as a team using a DevOps pipeline. The project was developed using Next.js with Typescript, using MongoDB for the database. Following a brief provided to us, the website was designed to support guest user functionality as well as extended functionality for authenticated users, including:
#### Guest
* View recipes, instructions and comments
* Search for recipes, including the option to filter results based on dietary restrictions
* Get most popular recipes posted
* View other user profiles and recipes
#### Authenticated
* Create, edit and delete recipes with image
* Edit profile - bio, display name, profile picture
* Set preferences - dark mode, units
* Comment on recipes
* Like/Favourite recipes
* View favourited recipes

This project also utilises Better Auth for handling authentication, signup, and session management, as well as Vercel for the website deployment.

## Project Management
#### Strategy
Throughout the project, we used a SCRUM framework as a way of planning, organizing and completing our work, using the weekly on-campus session to review each others work and use the time to plan new tasks for each member and work on documentation. Based on my previous experience in planning projects, we decided to use a Trello Kanban board, a visual project management tool that helps manage workflow and maximize efficiency (Atlassian, nd)

![Trello Board](pictures/final_trello.png)

We created each list in the Kanban to track current progress on work, and assigned individual members to each task based on the section of the project assigned to them. Each member could also comment on a Kanban entry to document specific information based on a task.

Furthermore, we used Whatsapp and the weekly sessions to communicate throughout the project, using the session time to have meetings to discuss each members current progression, any issues that need to be fixed, any further ideas for new features we can implement into the website, and assigning tasks for the next week.

Finally, we used Github based on previous experience to collaboratively bring our work together, using branches to separate work by task and individual. Using this strategy allowed each of us to focus on our own tasks, test any work completeled before sharing it with other members, and document the work individually. With this, we used the main branch in the repository for building and deploying new features, ensuring all work has been tested before merging.

![Github](pictures/github.png)
#### Roles
We divided up the roles in this project based on individual preference of each member. 

**Zac and Ethan** were assigned to designing and developing the frontend, starting from a Figma design, developing HTML and CSS, and implementing it all into React components with backend. 

**Ash** played the role of team leader, as well as covering many parts of the project, including the backend and Rest API, setting up cloud services such as MongoDB and Better Auth, and assisted with frontend development

**Layne** was responsible for maintaining documentation, performing research for problem solving tasks and services, and writing the report.

Using this workflow allowed us to continually integrate and test new features, delegate work between members, and suggest new features to each other while maintaining a hierarchy of tasks to do. Furthermore, using this workflow has allowed us to track progress effectively and adjust our goals accordingly based on constraints like time limits. 

## Devops
### Deployment
##### Vercel

From the beginnning of the project, we set a focus on how we would deploy the website near the end of the project. Our initial idea was to self host it on Ash's server, however, due to issues related to security and reliability concerns due to networking constraints, we opted to use **Vercel** instead. After performing some research, we found that using Vercel would work best for us due to its ease of use, and great support with the framework we used to develop the web application. Furthermore, the use of Vercel allowed us to easily deploy new features directly from the main branch, while also allowing us to preview changes on a live website using previews of different branches.

![Vercel Deployment](pictures/vercel.png)

##### Other Cloud Service Integration

* Better Auth: For authentication on our webapp, we opted to use Better Auth due to its wide range of support for different frameworks and databases, including support for Next.js and MongoDB. As well as this, we picked it for its simplicity and wide range of features, supporting our plans for the authentication including providing Githuhb SSO.

```
export const auth = betterAuth({
    database: mongodbAdapter(db, {
        client,
    }),
    emailAndPassword: {
        enabled: true,
    },
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
        github: {
            clientId: process.env.GITHUB_CLIENT_ID as string,
            clientSecret: process.env.GITHUB_CLIENT_SECRET as string,

            mapProfileToUser: (profile) => ({
                username: profile.login,
                displayUsername: profile.login
            })
        }
    },
    plugins: [nextCookies(), username()],
});
```
* Cloudinary: For the needs of our small team, we found that Cloudinary would work perfectly for us for image storing and uploading. It's close integration with Next.js made it easy to implement into our web app, and its variety of features made it easy to transform images before using them on the website and allowed for easy use for the frontend developers 
```
 <div id="pfpOptions">
       <input ref={fileInputRef} type="file" accept="image/png,image/jpeg" hidden onChange={handleFileChosen}></input>
       <button id="upload" type="button" onClick={() => fileInputRef.current?.click()}>Upload photo</button>
       <button id="remove" type="button" onClick={handleRemovePhoto}>Remove photo</button>
</div>
```
* Upstash with Redis: During the development of the comments and likes endpoints, it became clear that implementing ratelimiting would be a sensible choice. Rate limiting is a strategy for limiting network traffic. It puts a cap on how often someone can repeat an action within a certain timeframe (Cloudflare, nd). Based on research performed, Ash chose to go with Upstash, specifically their ratelimiting library as it was simple to integrate, and functioned exactly how we needed it to. 
```
export const commentLimit = new Ratelimit({
redis,
limiter: Ratelimit.slidingWindow(3, "1 m"),
analytics: true,
prefix: "ratelimit:comment"
});
```
* Using Upstash has also allowed us to view basic analytics of the website, such as traffic and bandwidth usage
![Upstash Dashboard](pictures/upstash.png)

### Testing

From the beginning of the project, we intended on experimenting with different testing techniques, covering both E2E(End to End) component testing and unit testing. Our testing plan included using **Cypress** for E2E testing and **Jest** for unit testing, however we were only able to perform a few Cypress tests on the frontend.

##### Cypress

Cypress is a web development testing library covering E2E and Unit testing. We chose to use Cypress based on strong recommendation by our lecturer, as well as for its versatility, allowing the frontend team to test many components of the website on different browsers, and preview tests before pushing to Github, while also having integration with Github Actions. However, throughout the project, we faced hurdles with trying to get our Cypress testing to work on Github due to a multitude of issues, therefore we opted to run tests locally instead.

![Cypress test performed by Zac](pictures/cypress.png)

**Example of Cypress test**
```
 it("Displays a recipe title, prep time, cook time and servings. This will eventually be a thumbnail style icon that can be clicked to view the whole recipe.", () => {
        cy.intercept("GET", "**/api/recipe/search*", {
        statusCode: 200,
        body: {
            result: {
                _id: mockRecipeId,
                rcpName: "Pot Noodle Sandwich",
                rcpDesc: "Pot Noodle of your choice between two slices of bread.",
                prepTime: 5,
                cookTime: 5,
                servings: 1,
                allergens: "Sleep",
            },
            steps: [
            { _id: "step1", stepNum: 1, instruction: "Prepare the pot noodle following the istructions on the packaging." },
            { _id: "step2", stepNum: 2, instruction: "Butter your bread if desired and place pot noodle between the slices." },
            ],
        },
        }).as("getRecipe");

        cy.get("#searchBar").type(mockRecipeId);
        cy.get("#searchButton").click();

        cy.wait("@getRecipe");

        cy.get("#resultsContainer").within(() => {
        cy.contains("h2", "Pot Noodle Sandwich").should("be.visible");
        cy.contains("Pot Noodle of your choice between two slices of bread.").should("not.exist");
        cy.contains("Prep Time: 5 mins - Cook Time: 5 mins - Servings: 1").should("be.visible");
        cy.contains("Allergens: Sleep").should("not.exist");
        });
    });
```

##### Jest

Jest is another web development testing library designed for backend Unit testing, developed by Meta. For our backend, we intended to use Jest to test a multitude of API unit tests using Mongo Memory Server, an independent test database that runs in memory to create mock data. However, we were unable to get the Jest testing to work, and due to recommendation by our lecturer, opted out of using Jest.

### Communication

Establishing good communication and teamwork was a very important aspect we took into consideration early on, as multiple of us had less experience with web development including certain aspects such as developing react components and following a devops pipeline. 

#### Whatsapp

Our main mode of communication was WhatsApp, as it was the platform we each used the most and found easiest to share ideas, or ask for help when needed. This ensured we could work on our individual parts of the project and efficiently communicate remotely.

![Whatsapp](pictures/whatsapp.png)

#### Trello

While Trello was mainly used for tracking progress throughout the project, we also used it to assign tasks, send alerts for bugs found in code, and using comments to explain work that had been completed.

![Trello](pictures/trello_comment.png)

#### In-person Sessions

Our most important time for communicating and collaborating was the weekly sessions on-campus. Using this time allowed us to share the work we had done for the week, provide each other suggestions, and plan what each member would work on for the next week. This time also allowed us to work collaboratively on the project and help each other with issues we encounter.

## Reflection

As a team, we found this project to be very challenging based on the experience we had coming into the module. However, reflecting on the work we have done, we believe that we have worked well as a team. We were able to use each others strengths and were constantly able to contribute to the project while ensuring we could keep track of progress for each member and communicate effectively all the work we had done. 

Due to our limited knowledge of using a DevOps workflow, we do believe there are gaps in our strategy that couldve been filled if we had done more research prior to starting the project. However, we still believe that we have made a great effort to adapt our workflow and learn new techniques to improve the process of working on this project and deploying it efficiently. 

If we were to repeat this project, more consideration will be put into the strategy we use for the project throughout, including thoroughly researching testing practices, and adopting more Unit testing with Jest and React Testing Library. As well as this, we would look further into researching the CI/CD pipeline, and implementing more automated processes like Github Actions, and branch delegation for aspects for the project such as previewing new features before fully deploying them to the public build. 

Finally, while we were happy with the services we used, we believe reflecting on it that assigning more time to researching and experimenting with different services, such as using PostgreSQL with an ORM instead of MongoDB, would've been sensible in ensuring we are happy with the choices we are making.

### Ash Reflection

Like the other members, I also came into this project with little experience on working on web applications and using a DevOps workflow. However, because of that, I have found this module to be very insightful in learning more about development processes, and have massively expanded my skills and knowledge on various aspects including

* Next.js: Prior projects we have worked on have only stretched to use Typescript with express and react. However, learning about react frameworks has provided a lot of insight for us for future projects, and taught us the necessary skills needed to develop more advanced projects.

* MongoDB: Previously, we have only used SQL databases running locally for other projects. Being able to learn about other types of databases, relational and non-relational, has been incredibly useful with applications that stretch beyond just web development

* Devops workflow: Using a DevOps workflow for this project has given all of us a better understanding on the practices that make working on the project more efficient and improve our ability to work as a team, and will be useful skills we can continue using on future projects and in employment

Overall, I am happy with the work we have produced and have enjoyed completing this module. Working on this project has inspired me to pursue more personal projects to continue expanding my knowledge on this field, exploring different strategies that can be followed and tools/services that can be used to produce high quality web applications.


