# SauceDemo Playwright Automation (AI-Assisted)

## Overview

This project demonstrates end-to-end test automation for the SauceDemo application using Playwright with TypeScript.

The focus is on:

* High-value user flows
* Maintainable test architecture
* AI-assisted test generation using Google Antigravity

---

## Tech Stack

* Playwright (TypeScript)
* Page Object Model (POM)
* AI-assisted development (Google Antigravity)

---

## Test Coverage

### Authentication

* Successful login
* Invalid login handling
* Locked user validation
* Protected route access
* Error recovery

### Product & Cart

* Product selection and cart sync
* Add/remove items
* Cart persistence
* Total calculation validation

### Checkout

* End-to-end purchase flow
* Form validation
* Checkout cancellation
* Cart reset after order

---

## Project Structure

```
tests/
pages/
utils/
```

---

## Key Design Principles

* Minimal, high-value test scenarios
* Stable selectors using Playwright best practices
* No overengineering
* Readable and maintainable test flows

---

## How to Run

```bash
npm install
npx playwright test
```

---

## Highlights

* Designed with a **Senior QA mindset**
* Focused on **quality over quantity**
* Demonstrates **effective use of AI in test automation**

---

## Future Improvements

* CI/CD integration (GitHub Actions)
* Test reporting enhancements
* Data-driven testing
