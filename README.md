# safora-qa-assignment-harshi

# Safora UI Automation Project

## Objective
This project automates the "Contact Us" form on the Safora website to ensure high-quality lead generation and proper field validation.

## Tech Stack
- **Framework:** Playwright
- **Language:** JavaScript
- **Assertion Library:** Playwright Expect

## Features Tested
1. **Negative Testing:** Verifying that the form prevents submission when required fields are empty.
2. **Positive Testing:** Verifying that a user can successfully send a message with valid credentials.

## How to Run the Tests

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your system.

### 2. Setup
Clone this repository and install the dependencies:
```bash
git clone <your-repo-link>
cd safora-qa-assignment
npm install
npx playwright install
```
