# Playwright Framework basic structure

## Content
1. Project Description
2. Prerequisites
3. How to Install
4. .env Configuration
5. Project Structure
6. Interfaces - types, fixtures - helpers created
7. how to run the Tests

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