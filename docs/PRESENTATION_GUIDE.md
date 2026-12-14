# NuriHub presentation guide

## What it does

NuriHub is an offline-friendly food nutrition reference and meal journal. It gives a student a simple way to explore nutrition values per 100g, record portions by meal, and compare daily totals with transparent profile-based estimates.

## Problem and audience

Nutrition labels and daily totals can be hard to compare when the values use different serving sizes. NuriHub puts food values on one per-100g basis and lets a user scale them to a logged portion. It is designed as a college project and a learning demonstration, not a medical product.

## Main features to demonstrate

- A landing page explains the application and links to the dashboard.
- The dashboard shows actual meal totals, profile-based targets, and simple meal groups calculated from the catalog's recipe portions.
- The food library supports search and locally stored category artwork; food details show nutrition and provide portion and meal selection.
- The meal log supports breakfast, lunch, dinner, and snacks, including earlier dates and entry removal.
- Profile settings save to the current browser and display estimated calories, macros, and BMI.
- The budget guide compares ten curated meals with a saved country, currency, and per-meal budget; each card opens measured ingredients and simple preparation steps.
- Sign-up and email-based sign-in create or reopen an explicitly local demo profile; they are not real authentication.
- The theme, desktop sidebar, and mobile navigation work; the theme and browser data persist after refresh.

## Technology and architecture

The frontend uses React, TypeScript, Vite, a system-font stack, and locally bundled food photographs with local illustration fallbacks. Catalog, meals, profile, demo sign-in, and budget features work offline. The backend uses Java, Spring Boot, Spring MVC, Spring Data JPA, and embedded SQLite. The browser calls a REST API running on the same computer. Spring's controller, service, and repository layers persist food data in `data/nurihub.db`. Profile, budget, demo profile, and meal data remain in browser local storage and are not sent to the backend.

## Suggested local demonstration

1. Run `.\start.cmd` from the project directory and open `http://localhost:8080`.
2. Open the food library, search for banana, and view its details.
3. Create a local demo profile through the Basics, Measurements, and Preferences steps. Set the meal budget separately in Budget and explain that sign-in is not real authentication.
4. Add a 150g banana to breakfast and another food to lunch.
5. Return to the overview or meal log and explain how the totals changed.
6. Remove one entry, refresh the page, and show that the profile and meal journal remain.
7. Open the budget guide, set a country/currency and per-meal amount, and compare the three sample meal estimates.
8. Switch themes and collapse/reopen the desktop sidebar (or open and close the mobile drawer).

## Example portion calculation

If a banana record has about 89 kcal per 100g, a 150g serving contributes:

```text
89 × 150 / 100 = 133.5 kcal
```

Protein, carbohydrate, fat, fiber, and sugar values use the same portion multiplier. The daily dashboard sums those values from the user's saved entries; it does not display placeholder intake totals.

## Database and API explanation

SQLite is an embedded database stored in a file, so a separate PostgreSQL server and database credentials are not required. The file is created on first launch and remains available after restarts. The food API supports list, search, details, create, update, and delete operations under `/api/foods`. Nutrition inputs are validated by the backend and stored as `BigDecimal` per 100g values.

## Limitations

- Profile and meal history belong to one browser on one device; they are not synchronized or backed up automatically.
- The demo sign-in stores an email/profile locally and has no password, server identity, or security protections. It is not authentication.
- Budget meal costs use fixed illustrative currency factors and are neither live store prices nor current exchange rates.
- Food photographs and fallbacks are bundled locally; the running app does not depend on internet access.
- Sample nutrition values and calorie/macronutrient targets are approximate and are not medical advice.
- There are no real accounts, food image recognition, clinical recommendations, or multi-user production safeguards.
- Project dependencies need to be installed or cached before an offline build; runtime features use local storage and the local API.

## Common questions

**Why use SQLite?** It stores data in a portable local file and avoids setting up a database server for a classroom demonstration.

**Where is personal information stored?** The profile and meals are stored in this browser's local storage. The API receives food catalog requests only.

**Is sign-in secure?** No. It is an email-only demo flow using local browser storage, with no passwords or identity service. It must not be presented as real authentication.

**Are the budget prices current?** No. Rounded per-serving recipe estimates and fixed illustrative currency factors demonstrate a budget comparison. The app does not fetch live market prices or exchange rates.

**How are the dashboard meal groups calculated?** Each recipe's catalog values are multiplied by its ingredient gram amounts. The app labels higher-protein meals at 20 g or more per serving, lower-calorie meals at 350 kcal or less, and balanced macros at minimum protein/carbohydrate thresholds and a maximum fat threshold. These are simple educational groupings, not personalized health advice.

**How is a calorie target estimated?** The application uses Mifflin–St Jeor with age, height, weight, sex, activity, and a small goal adjustment. Explain that this is a general estimate, not individual medical advice.

**How do you test the API?** `mvn test` starts the Spring context against a separate SQLite test file and exercises representative HTTP success, validation, search, update, delete, and not-found paths.

**Was every line manually written?** No. This project was developed with AI assistance and should be presented honestly as an AI-assisted implementation that was reviewed and tested.
