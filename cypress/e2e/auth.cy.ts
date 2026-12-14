describe("Authentication Page", () => {

    beforeEach(() => {
        cy.visit("http://localhost:3000/auth")
    });

    it("displays sign-in page", () => {
        cy.contains("Sign in to your kitchen").should("be.visible");

        cy.get("#first").should("be.visible");
        cy.get("#password").should("be.visible");
        cy.get("#fullname").should("not.exist")
        cy.get("#username").should("not.exist")
    });

    it("allows the user to enter login details", () => {
        cy.get("#first").type("test1@gmail.com");
        cy.get("#password").type("testpassword@123");

        cy.get("#first").should("have.value", "test1@gmail.com");
        cy.get("#password").should("have.value", "testpassword@123");
    })

    it("should switch to sign-up", () => {
        cy.get('#crelnk')
            .should("be.visible")
            .and("not.be.disabled")
            .click();
        
        cy.get("#crelnk").should("be.visible");    

        cy.get("#fullname").should("exist")
        cy.get("#username").should("exist")

    })
    it("allows typing on sign up page", () => {
        cy.get('#crelnk')
            .should("be.visible")
            .and("not.be.disabled")
            .click();

        cy.get("#fullname").should("be.visible")
        cy.get("#fullname").type("Cypress test")
        cy.get("#fullname").should("have.value", "Cypress test")
    })
})