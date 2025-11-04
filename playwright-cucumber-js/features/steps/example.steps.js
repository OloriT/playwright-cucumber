const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

Given('I open the Google homepage', async function () {
  await this.page.goto('https://www.google.com');
});

When('I search for {string}', async function (searchTerm) {
  await this.page.fill('textarea[name="q"]', searchTerm);
  await this.page.keyboard.press('Enter');
  await this.page.waitForSelector('h3');
});

Then('I should see results related to {string}', async function (expected) {
  const content = await this.page.content();
  assert(content.includes(expected), `Expected "${expected}" to appear in search results`);
});
