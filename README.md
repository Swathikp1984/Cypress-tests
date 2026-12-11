# Cypress-tests

# Getting Started

Everything needed to run Cypress and the tests is included in the project. After installing the dependencies by running npm i, Cypress can be run using the run commands as described below.

## Installing
Navigate to the Testing directory and Install the dependencies via npm:

npm i

## Running the Cypress tests

The cypress tests are run from the Testing directory.

The user credentials are specified in the users.js file

Open the Cypress application for running the tests:

 npx cypress open   

Choose **E2E Testing** configuration and **Chrome** browser in the step to see the list of spec files. Click on the test to run , that will open the cypress with the test run.

## Running all tests from the console

 npx cypress run   


## Screenshots

On test fails, the screenshots showing the fail will be available in this directory

## Html report 

To generate Mochawesome HTML report run the command below which will generate index.html file under reports/html ( I have attached sample html)

npm run html-report 

## videos

Mp4 videos wil be saved in reports/videos folder for all tests 

## Test websites 

1. Used https://practicetestautomation.com/practice-test-login/ website for login flows 
2. Used https://gorest.co.in/public/v1/ for API tests

## CI/CD 

Added git hub workflows to run the tests nightly 
