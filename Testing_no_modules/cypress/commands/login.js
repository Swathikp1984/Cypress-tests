const el = require('../support/elements');
const users = require('../support/users');

Cypress.Commands.add('login_with_user', (username, password) => {

    cy.visit(Cypress.env('UIUrl'));
    cy.entering_user_details(users.username, users.password);
    cy.verify_login();

});

Cypress.Commands.add('login_with_invalid_user', (username, password) => {

    cy.visit(Cypress.env('UIUrl'));
    username = cy.get(el.field.usernameField).type(users.InvalidUserName);
    password = cy.get(el.field.passwordField).type(users.password);
    cy.verify_login();

});

Cypress.Commands.add('login_with_incorrect_password', (username, password) => {

    cy.visit(Cypress.env('UIUrl'));
    username = cy.get(el.field.usernameField).type(users.username);
    password = cy.get(el.field.passwordField).type(users.IncorrectPassword);
    cy.verify_login();

});

Cypress.Commands.add('login_with_no_user_details', (username, password) => {

    cy.visit(Cypress.env('UIUrl'));
    cy.verify_login();

});

Cypress.Commands.add('entering_user_details', (username, password) => {

    username = cy.get(el.field.usernameField).type(users.username);
    password = cy.get(el.field.passwordField).type(users.password);

});

Cypress.Commands.add('verify_login', () => {

    cy.contains(el.button.login).click();

});


Cypress.Commands.add('verify_logged_user', () => {
    cy.get("title").contains("Logged In Successfully");
    cy.contains("Congratulations student. You successfully logged in!");
    cy.contains("Log out");
});

Cypress.Commands.add('login_with_lengthy_username', (username, password) => {

    cy.visit(Cypress.env('UIUrl'));
    username = cy.get(el.field.usernameField).type(users.LengthyUsername);
    password = cy.get(el.field.passwordField).type(users.password);
    cy.verify_login();

});


Cypress.Commands.add('login_with_password_specialChars', (username, password) => {

    cy.visit(Cypress.env('UIUrl'));
    username = cy.get(el.field.usernameField).type(users.username);
    password = cy.get(el.field.passwordField).type(users.PasswordWithSpecialChars);
    cy.verify_login();

});