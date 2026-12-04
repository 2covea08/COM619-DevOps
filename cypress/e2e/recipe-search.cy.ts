describe("Recipe Search", () => {
    const recipeName = "betterauth-test2"

    beforeEach(() => {
        cy.visit("http://localhost:3000/search")
    })

    it("Displays a recipe title, prep time, cook time and servings. This will eventually be a thumbnail style icon that can be clicked to view the whole recipe.", () => {
        cy.intercept("GET", "**/api/recipe/search*", {
        statusCode: 200,
        body: {
            result: {
                _id: "6b0cacf5426c7c808690ff1e",
                rcpName: "testing update",
                rcpDesc: "im going a tad insane",
                prepTime: 0,
                cookTime: 15,
                servings: 25,
            },
            steps: [
            { _id: "6b0cacf5426c7c808690ff1f", stepNum: 1, instruction: "do the thing" },
            ],
        },
        }).as("getRecipe");

        cy.get("#searchBar").type(recipeName);
        cy.get("#searchButton").click();

        cy.wait("@getRecipe");

        cy.get("#resultsContainer").within(() => {
        cy.contains("h2", "betterauth-test2").should("be.visible");
        cy.contains("this is a test of nextjs with better auth2").should("not.exist");
        cy.contains("Prep Time: 0 mins - Cook Time: 0 mins - Servings: 1").should("be.visible");
        cy.contains("Allergens: Sleep").should("not.exist");
        });
    });

    it("Error message is displayed when the API sends an error", () => {
        const falseId = "errorId"

        cy.intercept("GET", "**/api/recipe/search*", {
            statusCode: 400,
            body: {
                message: "This recipe ID is not valid."
            }
        }).as("getFalseRecipe")

        cy.get("#searchBar").type(falseId)
        cy.get("#searchButton").click()

        cy.wait("@getFalseRecipe")

        cy.contains("p", "This recipe ID is not valid.").should("be.visible")
        cy.get("h3").should("not.exist")
    })

})