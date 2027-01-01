# IS4600 Group 13 - Test Automation (Cypress + Cucumber)

15 API + 15 UI scenarios for each member, 180 in total.

| Folder in cypress/e2e | Member | Run only this module |
|---|---|---|
| access | 224060K Gunathilaka S.G.S.K. | npm run test:access |
| categories | 224188J Sumanarathna H.M.D.B. | npm run test:categories |
| plants | 224019U Bandara H.G.P.M. | npm run test:plants |
| sales | 224070P Harshana A.M.K. | npm run test:sales |
| users | 224203E Viduranga G.J.S. | npm run test:users |
| client | 224238N Jayawardhana W.A.J.M. | npm run test:client |

## Where is Cucumber and where is Cypress
- Cucumber: the `.feature` files in `cypress/e2e/` (Given / When / Then)
- Step definitions (the code behind each line): `cypress/support/step_definitions/`
- Cypress: runs the steps in a browser and sends the API requests
- They are connected by `@badeball/cypress-cucumber-preprocessor`

## Before running
- Java, MySQL 8.0 and Node.js installed
- The application (Task 3 jar) running on http://localhost:8080
- WARNING: every run empties the `qa_training_app` database and loads the test data again
- DB settings are at the top of `cypress.config.js`

## Run
    npm install
    npm test          # all modules, report in reports/report.html
    npm run open      # watch it run in the browser

## GitHub Actions
`.github/workflows/tests.yml` runs all 180 scenarios on every push to main (or from the Actions tab).
- It needs the repository secret `APP_ZIP_URL`: a direct download link to the Task 3 zip.
- The result is 172 passed and 8 failed (the bugs below), so the run is marked red.
- The report and screenshots are in the `test-report` artifact of each run.

## Expected failures (bugs in the application, not in the test code)
| Test case | Bug |
|---|---|
| TC_PLANT_API_05 | BUG-004 price 0 accepted |
| TC_PLANT_UI_01 | BUG-006 Low badge at quantity 5 |
| TC_SALE_UI_07 | BUG-008 date message differs from the SRS |
| TC_USER_UI_08 | BUG-009 Cancel still deactivates |
| TC_CLIENT_API_13 | BUG-012 stock not reduced |
| TC_CLIENT_API_15 | BUG-013 other Clients' purchases returned |
| TC_CLIENT_UI_08 | BUG-014 out of stock shown as In Stock |
| TC_CLIENT_UI_15 | BUG-016 purchase time 5 h 30 min early |

## Notes
- TC_ACC_UI_15 does not wait 8 hours: it moves the saved expiry time in the browser into the past.
- TC_USER_UI_10 does the Admin action through the API instead of a second browser.
- TC_USER_API_14 uses the real field names `mainCategories` and `subCategories`.
