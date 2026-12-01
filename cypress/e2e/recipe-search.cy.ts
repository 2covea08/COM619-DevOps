describe("Recipe Search", () => {
    const mockRecipeId = "89g5a6f5s4d8f5f6a8g9x8c7"

    beforeEach(() => {
        cy.visit("http://localhost:3000/search")
    })

    it("Displays a recipe title, prep time, cook time and servings. This will eventually be a thumbnail style icon that can be clicked to view the whole recipe.", () => {
        cy.intercept("GET", `/api/recipe/search?query=${mockRecipeId}`, {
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

    it("Error message is displayed when the API sends an error", () => {
        const falseId = "errorId"

        cy.intercept("GET", `/api/recipe/search?query=${falseId}`, {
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