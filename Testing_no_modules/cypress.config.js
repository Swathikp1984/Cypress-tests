const { defineConfig } = require('cypress');

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    charts: true,
    reportPageTitle: 'custom-title',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
    "quite": true,
        "overwrite": true,
        "html": false,
        "json": true
  },
  chromeWebSecurity: false,
  defaultCommandTimeout: 30000,
  e2e: {
    setupNodeEvents(on, config) {
   require('cypress-mochawesome-reporter/plugin')(on);
    },
    baseUrl: 'https://gorest.co.in/public/v1/'
  },
  env: {
    UIUrl: 'https://practicetestautomation.com/practice-test-login'
  }
})
