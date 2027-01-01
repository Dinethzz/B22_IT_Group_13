# IS4600 Group 13 - Test Automation (Cypress + Cucumber)

Module included: Sales Management (224070P), 15 API + 15 UI scenarios.

## Where is Cucumber and where is Cypress
- Cucumber: the `.feature` files in `cypress/e2e/` (Given / When / Then)
- Step definitions (the code behind each line): `cypress/support/step_definitions/`
- Cypress: runs the steps in a browser and sends the API requests
- They are connected by `@badeball/cypress-cucumber-preprocessor`

## Before running
- Java, MySQL 8.0 and Node.js installed
- The application running on http://localhost:8080 (see the Deployment Guide)
- WARNING: every run empties the `qa_training_app` database and loads the test data again
- DB settings are at the top of `cypress.config.js`

## Run
    npm install
    npm run test:sales     # run in the terminal, report in reports/report.html
    npm run open           # watch it run in the browser

Expected: TC_SALE_UI_07 fails because of BUG-008. The other 29 should pass.
