const users = require('../support/users');
const errors = require('../support/errormessages')

describe('Tests for Login flow', () => {

    it('Login with valid user credentials', () => {
        cy.login_with_user();
        cy.verify_logged_user();
    });


    it('Login with incorrect username', () => {
        cy.login_with_invalid_user();
        cy.contains(errors.login.usernameField);

    });


    it('Login with incorrect password', () => {
        cy.login_with_incorrect_password();
        cy.contains(errors.login.passwordField);

    });

    it('Login with no user details', () => {
        cy.login_with_no_user_details();
        cy.contains(errors.login.usernameField);

    });

    it('Login with lengthy username', () => {
        cy.login_with_lengthy_username();
        cy.contains(errors.login.usernameField);

    });

    it('Login with a password which has mix of special chars , numbers and alphabets', () => {
        cy.login_with_password_specialChars();
        cy.contains(errors.login.passwordField);

    });

});