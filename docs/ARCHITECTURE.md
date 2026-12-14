# NuriHub architecture

NuriHub is a local single-user demonstration. The React interface and Spring Boot API run on one computer. Runtime data stays local: foods are stored in SQLite and the profile, theme, and meal journal are stored by the browser.

See the [system diagrams](diagrams/README.md) for the use cases, backend class structure, meal recommendation/logging sequence, data flow, activity flow, and the actual single-table SQLite ERD and physical schema.

## Application structure

```text
Browser
  React + TypeScript + Vite
  Landing / Local demo sign-in and signup / Overview / Food library and details
  Meal log / Budget guide / Profile
       | same-origin HTTP requests to /api during the integrated run
       v
Spring Boot
  FoodController -> FoodService -> FoodRepository (Spring Data JPA)
                                              |
                                              v
                                    data/nurihub.db (SQLite)

Browser localStorage: profile + meal entries + theme + demo account/session + budget
```

The backend remains at the project root to avoid a disruptive directory move. Vite builds the production website into `src/main/resources/static`; `start.cmd` runs that build before launching Spring Boot. During frontend development, Vite serves on port 5173 and proxies `/api` to the backend on port 8080.

## Backend layers

- `FoodController` defines the REST contract and converts validated request DTOs to entity values.
- `CreateFoodRequest` validates names, categories, text lengths, and non-negative nutrition.
- `FoodService` contains search, create, update, and delete behavior, including the not-found rule.
- `FoodRepository` is a Spring Data JPA repository.
- `Food` is persisted with generated IDs and `BigDecimal` nutrient values.
- `ApiExceptionHandler` returns consistent 400 and 404 JSON responses without stack traces.
- `DataInitializer` adds 30 curated foods by case-insensitive name without replacing existing catalog entries, and fills safe defaults for older rows.

## SQLite database

The default database is `data/nurihub.db`, relative to the project directory. SQLite JDBC creates the file, and the application creates its parent directory before startup. The database is a normal local file: it persists across restarts and can be copied as a backup while the application is stopped. Set `NURIHUB_DB_PATH` to choose another writable path. Hibernate updates the schema on startup. Startup adds curated catalog foods that are missing by case-insensitive name; existing catalog records are not replaced, preserving local edits.

The `foods` table stores:

- Generated `id`, `name`, `category`, optional description and origin country.
- Calories, protein, carbohydrates, fat, fiber, and sugar per 100 grams.

No separate database server, username, password, or network connection is used. A test override writes to `target/test-nurihub.db`, keeping integration tests away from the default catalog.

## Request and response flow

1. The browser requests `GET /api/foods` or searches with `?search=...`.
2. Spring MVC invokes `FoodController`; request bodies use Jakarta validation.
3. `FoodService` executes the business operation through the JPA repository.
4. Hibernate reads or writes the SQLite file.
5. The controller returns JSON with standard HTTP status codes. The global handler formats expected validation and not-found errors.

The UI shows loading, empty, and error states when fetching foods. The integrated site uses same-origin requests. CORS is restricted to localhost development origins for Vite.

## Nutrition and meal flow

For a food portion, each per-100g value is multiplied by `grams / 100`. Daily totals sum those scaled values for entries on the selected date. The user can add or remove a portion from breakfast, lunch, dinner, or snack; progress indicators recalculate from the resulting journal data.

The profile estimator uses the Mifflin–St Jeor equation, an activity multiplier, and a modest goal adjustment. Protein is estimated from body weight; carbohydrate and fat targets are derived from a share of estimated energy. The UI also displays an estimated BMI when profile values are valid. These are educational estimates, not medical guidance.

Profile, meal history, theme, first-visit landing preference, demo profile, demo sign-in state, and budget settings are browser-local JSON values. Invalid stored JSON falls back safely; failed writes are reported in the interface. These values are not sent to the API.

## Demo profile and budget guide

The sign-up form saves an email and the requested profile fields to this browser, then opens the dashboard. Demo sign-in compares the entered email with the locally saved profile. It does not collect or store a password, contact a server, verify identity, or protect data; this is a navigation/demo convenience, not authentication.

Budget settings save a per-meal amount, country, and display currency locally. Ten curated recipes use measured portions of foods in the seeded catalog, and their displayed nutrition totals are computed from those catalog values. Recipe cards open ingredient and preparation details. Rounded recipe cost estimates are multiplied by fixed illustrative currency factors; they are not live prices or exchange rates. Each card compares its estimate with the user's entered budget and explains the result. The demo profile flow does not collect budget details.

The Overview groups available recipes into "Higher protein" (at least 20 g per serving), "Lower calorie" (up to 350 kcal per serving), and "Balanced macros" (at least 15 g protein, 30 g carbohydrates, and at most 25 g fat). These are simple labels calculated from local recipe portions, not individualized health recommendations.

## Photos and offline behavior

Food cards use locally bundled photos and illustrations under `frontend/public/foods`; the image mappings and attribution are documented in `frontend/public/foods/PHOTOS.md`. If a photo cannot load, the card switches to a local illustration. No runtime image host is required. Nutrition data remains in the local SQLite database, while profile, meal, login-demo, and budget features remain in browser localStorage. A system-font stack is used so the interface does not download fonts.

## V1 boundaries

- There are no real accounts, secure authentication, server-synced profile or meal records, or cross-device synchronization. The email-only demo flow is not security.
- The curated food catalog is educational and values are approximate per-100g reference values.
- Nutrition estimates do not account for medical conditions or individual clinical guidance.
- Food photos and visual fallbacks are bundled locally; the running app does not fetch external images.
- The application has no image recognition or AI recommendations.
- This local demo is not designed as a production multi-user health service.
