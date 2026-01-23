**Playwright Automation Framework (JavaScript)**

This repository contains an end-to-end test automation framework built using Playwright with JavaScript,
integrated with GitHub Actions CI pipeline for continuous testing.

**Tech Stack**
Automation Tool: Playwright
Language: JavaScript (Node.js)
Test Runner: Playwright Test
CI/CD: GitHub Actions
Reporting: Playwright HTML Report
Version Control: GitHub

**Project Structure**
playwright-automation/
│── tests/                 # Test files
│── pages/                 # Page Object Model (POM)
│── fixtures/              # Test data / fixtures
│── utils/                 # Utility/helper functions
│── playwright.config.js   # Playwright configuration
│── package.json           # Project dependencies
│── .github/workflows/     # GitHub Actions pipeline
│── README.md              # Project documentation

**Prerequisites**
Make sure you have the following installed:
Node.js (v18 or above recommended)
npm or yarn
Git
Check versions:
node -v
npm -v

**Installation**
Clone the repository:
git clone https://github.com/<your-username>/<repo-name>.git
Navigate to project folder:
cd <repo-name>
Install dependencies:
npm install
Install Playwright browsers:
npx playwright install

**Running Tests**
Run all tests
npx playwright test

Run tests in headed mode
npx playwright test --headed

Run tests in a specific browser
npx playwright test --project=chromium

Run a specific test file
npx playwright test tests/login.spec.js

**GitHub Actions CI Pipeline**
This framework is integrated with GitHub Actions to run tests automatically.
Pipeline Triggers:
On push to main branch
On pull request
CI Features:
Installs dependencies
Runs Playwright tests
Uploads Playwright HTML report as artifact
Pipeline file location:
.github/workflows/playwright.yml
