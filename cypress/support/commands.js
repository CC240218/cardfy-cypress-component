// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

/// <reference types="cypress" />

Cypress.Commands.add('alertErrorText', (expectText) => {
    cy.contains(`.alert-error`, expectText)
        .should('be.visible');
});

Cypress.Commands.add('typeInputs', (value, textImputs) => {
    cy.get(`[data-cy="${value}"]`).type(textImputs)
});

Cypress.Commands.add('clickButton', (labelBanck) => {
    cy.contains('button', labelBanck).click();

});

Cypress.Commands.add('submitButton', () => {
    cy.get('[data-cy="addCard"]').click();
});

Cypress.Commands.add('msg_successSubmit', (textMsg) => {
    cy.get('.msg-success')
        .should('be.visible')
        .and('have.text', textMsg);
});

Cypress.Commands.add('typeAllInputs', (dataCard) => {
    if (dataCard.bank == null) {
        cy.typeInputs('number', dataCard.number);
        cy.typeInputs('holderName', dataCard.holderName);
        cy.typeInputs('expirationDate', dataCard.expirationDate);
        cy.typeInputs('cvv', dataCard.cvv);

    } else {
        cy.typeInputs('number', dataCard.number);
        cy.typeInputs('holderName', dataCard.holderName);
        cy.typeInputs('expirationDate', dataCard.expirationDate);
        cy.typeInputs('cvv', dataCard.cvv);
        cy.clickButton(dataCard.bank);
    }

})