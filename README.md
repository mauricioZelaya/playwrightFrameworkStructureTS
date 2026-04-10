# Playwright Framework basic structure

## Content
1. Project Description
2. Prerequisites
3. How to Install
4. .env Configuration
5. adding allure
6. Project Structure
7. Interfaces - types, fixtures - helpers created
8. how to run the Tests

## Project Description

This is a small project to use as an example in diferent branches how to structure and grown an automation framework using playwright with Typescript

## Prerequisites
**Basic knowledge of:**
- Automation concepts
- typescript
- playwright
- POM
- VS code

## How to Install
Open VSCode
Open a terminal into the folder where you will create the project
Install Playwright first time
```bash
npm init playwright@latest
```
Install Playwright browsers
```bash
npx playwright install
```

## .env Configuration
Install dotenv
```bash
npm install dotenv --save-dev
```

## Adding Allure
Install Allure for reporting
```bash
npm install --save-dev allure-playwright allure-commandline
```

open **playwright.config.ts** and search for **reporter** command line and add
```bash
['allure-playwright', { outputFolder: 'allure-results' }]
```
at the end and add allure-results and allure-report into the .gitignore file

### run allure report
after run the tests execute:
```bash 
npx allure generate allure-results --clean -o allure-report
```
and then
```bash
npx allure open allure-report
```

## Project Structure
```bash 
mi-framework/
├── github/
├── fixtures/
├── pages/
├── reports/       
├── tests/              # tests de ejemplo (puedes borrarlos)
├── types/       
├── utils/       
├── playwright.config.ts
├── package.json
├── tsconfig.json       # lo crea Playwright automáticamente
├── .env.example
└── .gitignore
```