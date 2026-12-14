# NuriHub

NuriHub is a small, offline-friendly nutrition and meal-journal app for a college demonstration. A React and TypeScript website uses a local Spring Boot API. Food records are stored in an embedded SQLite database on the same computer; the profile, theme, and meal journal stay in the current browser.

The application does not need PostgreSQL, database credentials, or cloud accounts. Core logging, profile, budget, and food-catalog functionality runs locally; food photos and illustrations are bundled with the app, so browsing does not require an internet connection. Sample nutrition and meal-cost values are educational, not medical guidance or live market prices.

## Features

- Landing page, daily dashboard with nutrition-data-based meal ideas, food library, food details, meal log, and Profile settings.
- Search foods and view calories, macronutrients, fiber, sugar, descriptions, and categories per 100g.
- Add food portions to breakfast, lunch, dinner, or snacks; review earlier days and remove entries.
- Estimate calorie and macronutrient targets from profile information.
- Create a local demo profile through three onboarding steps; demo sign-in is stored in this browser only, and budget setup stays in the Budget section.
- Compare ten curated food-catalog meals with a saved per-meal budget, country, and currency; open each recipe for ingredients, nutrition, and preparation steps.
- Persist foods in a local SQLite file; persist the profile, meal history, and theme in browser local storage.
- Responsive navigation with desktop sidebar collapse and mobile drawer, light/dark themes, and reduced-motion support.
- Bundled SVG photo fallbacks, a system-font stack, and clear loading, empty, and error states.

## Technology

- Java 25, Spring Boot 3.5, Spring MVC, Spring Data JPA, Hibernate, SQLite JDBC.
- React, TypeScript, Vite, and Lucide icons.
- JUnit and Spring Boot Test with a separate SQLite test database.

## Project layout

```text
src/main/java/          Spring Boot API, JPA entities, services, and configuration
src/main/resources/     SQLite configuration and built frontend assets
src/test/java/          Backend startup and HTTP integration tests
frontend/src/           React/TypeScript application and styles
frontend/public/foods/  Locally stored category photo fallbacks
docs/                   API, architecture, and presentation documentation
docs/diagrams/          Use-case, class, sequence, data-flow, activity, ERD, and physical schema diagrams
data/nurihub.db         Default local database (created automatically, ignored by Git)
```

The backend is intentionally at the project root rather than in a nested `backend/` directory.

## Prerequisites

- JDK 25.
- Maven 3.9 or newer.
- Node.js 20 or newer and npm.

Maven and npm dependencies must be available locally before an offline build. Prepare the dependency caches while connected or bring preinstalled dependencies. The running application does not require external network services.

## Run the complete app

From the project directory on Windows:

```powershell
.\start.cmd
```

The script builds the frontend into Spring Boot's static resources and starts the backend. No `.env` file is required. Open [http://localhost:8080](http://localhost:8080). The API is at [http://localhost:8080/api/foods](http://localhost:8080/api/foods).

The first launch creates `data/nurihub.db` and adds any missing curated foods. Existing records are not overwritten during seeding, so keep this file to preserve food records and local edits. The database directory is excluded from version control.

### Optional local configuration

Copy `.env.example` to `.env` if you want to change the database path or server port. `start.cmd` reads those optional assignments. Alternatively, set `NURIHUB_DB_PATH` and `SERVER_PORT` in the process environment.

```text
NURIHUB_DB_PATH=./data/nurihub.db
SERVER_PORT=8080
```

Relative database paths are resolved from the project directory. Make sure a custom database file's parent directory is writable. Do not put personal profile or meal information in a shared database: those values are kept separately in each browser's local storage.

## Frontend development

The integrated command above serves the built website and API together. For frontend development with Vite, first start the backend, then use a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Vite proxies `/api` to the backend at `http://localhost:8080`. `npm install` is only needed when dependencies are not already installed.

## API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/foods` | List foods |
| GET | `/api/foods?search=apple` | Case-insensitive name search |
| GET | `/api/foods/{id}` | Get one food |
| POST | `/api/foods` | Create a food (201) |
| PUT | `/api/foods/{id}` | Update a food |
| DELETE | `/api/foods/{id}` | Delete a food (204) |

Nutrition request values use a per-100g basis. The API validates nonblank names/categories, required calories and macronutrients, and non-negative nutrition. Missing food IDs return 404. See [API documentation](docs/API_DOCUMENTATION.md) for request and response examples.

## Diagrams

The [NuriHub diagrams](docs/diagrams/README.md) include rendered Mermaid views and editable sources for the use cases, backend classes, meal recommendation/logging sequence, data flow, activity, SQLite ERD, and physical schema.

## Testing and building

From the project root:

```powershell
mvn test
```

From `frontend/`:

```powershell
npm.cmd run build
```

The Maven test profile uses `target/test-nurihub.db`, not the user's persistent database. The test suite covers application startup and HTTP list/search/get/create/update/delete/validation behavior.

## Known limitations

- There are no accounts or server-synced profile/meal records. Browser data is local to one browser profile and device.
- Sign-in is an email-only demo flow with no password, server identity, or security protections. It is not authentication; do not enter sensitive personal information.
- Food nutrition values are approximate; calorie and nutrient targets are estimates for educational use, not medical advice.
- Meal-price recommendations use a curated menu and rounded illustrative costs with fixed currency factors, not live food or exchange-rate data. Ingredient nutrition is calculated from the local catalog.
- Food photographs, category illustrations, catalog data, and browser-held profile and meal data are local to the application or browser.
- V1 does not sync data across devices, recognize food images, or provide individualized health recommendations.
- Database updates are handled by Hibernate schema update; back up `data/nurihub.db` before replacing application versions.
- The app is a local college demonstration, not a production multi-user health service.

## Demonstration

1. Run `.\start.cmd` and open the local website.
2. Browse the food library, search for banana, and open its details.
3. Create a demo profile through the three-step onboarding; set any meal budget separately in Budget.
4. Add 150g of banana to breakfast and another food to lunch.
5. Return to the dashboard or meal log and check the totals.
6. Refresh to confirm the browser profile and meal journal persist; switch the theme and collapse/reopen the sidebar.

## Future ideas

Add import/export for the browser-local journal, locally bundled photo sets, and focused UI interaction tests.
