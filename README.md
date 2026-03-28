# Playwright Test Task – Wikipedia Language Switch

## 📌 Description

This project contains an automated test for verifying the functionality of changing the interface language for an authenticated user on Wikipedia.

The test is implemented using **Playwright** with **TypeScript** and runs inside a **Docker container**.

---

## 🧪 Test Case

**Scenario:** Successful interface language switch for an authenticated user on Wikipedia.

**Steps:**

1. The user logs into the application.
2. Navigates to **Preferences**.
3. Opens the **User profile** tab.
4. In the **Internationalisation** section, selects a different interface language (Estonian).
5. Saves the changes.

**Expected Result:**

* The interface language of the application is updated to the selected language.

**Postconditions:**
- Interface language is switched back to English after test execution

---

## ⚙️ Technologies

* Playwright
* TypeScript
* Docker

---

## 🔐 Environment Variables

Create a `.env` file in the root of the project:

```
WIKI_USERNAME=your_username
WIKI_PASSWORD=your_password
```

> ⚠️ This file must not be committed to the repository.

---

## 🚀 How to Run Tests (Docker)

### 1. Build Docker image

```
docker build -t my-playwright-image .
```

### 2. Run tests

```
docker run --rm \
  --env-file .env \
  -v $(pwd)/playwright/.auth:/app/playwright/.auth \
  -v $(pwd)/playwright-report:/app/playwright-report \
  my-playwright-image
```

---

## 🚀 How to Run Tests (Locally)

# 1. Install dependencies
npm install

# 2. Create .env file
WIKI_USERNAME=your_username

WIKI_PASSWORD=your_password

# 3. Run tests
npx playwright test

# 4. Open report
npx playwright show-report

## 📊 Test Report

After execution, the HTML report will be available at:

```
playwright-report/index.html
```

To open the report:

```
npx playwright show-report ./playwright-report
```

---

Before running tests locally, make sure you have created a `.env` file with valid credentials.

## 📁 Notes

* Authentication is handled using Playwright `storageState`.
* Sensitive data is stored in environment variables.
* Test results and authentication data are not stored in the repository.
