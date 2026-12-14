# NuriHub diagrams

These diagrams describe the implemented application, not planned features. The editable Mermaid
sources are linked below and the diagrams render in Markdown viewers that support Mermaid.

**Storage boundary:** SQLite contains only the `foods` table. Profile values, meal-log entries,
demo account/session state, theme, and budget preferences are browser `localStorage` values; they
are not database entities and have no foreign-key relationships. Recommendations are calculated
in the browser from the fetched catalog and the curated recipe definitions.

## 1. Use-case diagram

Source: [01-use-case.mmd](01-use-case.mmd)

```mermaid
flowchart LR
    student([Student])

    subgraph app["NuriHub application"]
        welcome([View welcome page])
        demo([Create local demo profile or sign in])
        browse([Browse and search loaded food catalog])
        details([View food details])
        log([Log or remove meal portions])
        overview([Review daily totals and meal suggestions])
        budget([Set budget and compare curated meals])
        profile([Edit profile and food preferences])
        theme([Change theme and navigation])
    end

    subgraph local["Local persistence"]
        api([Food REST API])
        sqlite[(SQLite foods database)]
        storage[(Browser localStorage)]
    end

    student --> welcome
    student --> demo
    student --> browse
    student --> details
    student --> log
    student --> overview
    student --> budget
    student --> profile
    student --> theme
    browse --> api
    api --> sqlite
    log --> storage
    overview --> storage
    profile --> storage
    budget --> storage
    demo --> storage
    theme --> storage
```

## 2. Class diagram

Source: [02-class.mmd](02-class.mmd)

```mermaid
classDiagram
    class FoodController {
        +createFood(request) ResponseEntity
        +getAllFoods(search) List~Food~
        +getFoodById(id) Food
        +updateFood(id, request) Food
        +deleteFood(id) ResponseEntity
    }
    class CreateFoodRequest {
        +name: String
        +category: String
        +description: String
        +originCountry: String
        +caloriesPer100g: BigDecimal
        +proteinPer100g: BigDecimal
        +carbsPer100g: BigDecimal
        +fatPer100g: BigDecimal
        +fiberPer100g: BigDecimal
        +sugarPer100g: BigDecimal
    }
    class FoodService {
        +getAllFoods() List~Food~
        +searchFoods(search) List~Food~
        +getById(id) Food
        +createFood(food) Food
        +updateFood(id, values) Food
        +deleteFood(id) void
    }
    class FoodRepository {
        <<interface>>
        +findAll() List~Food~
        +findByNameContainingIgnoreCase(name) List~Food~
        +findById(id) Optional~Food~
        +save(food) Food
        +deleteById(id) void
    }
    class JpaRepository {
        <<interface>>
    }
    class Food {
        -id: Long
        -name: String
        -category: String
        -description: String
        -originCountry: String
        -caloriesPer100g: BigDecimal
        -proteinPer100g: BigDecimal
        -carbsPer100g: BigDecimal
        -fatPer100g: BigDecimal
        -fiberPer100g: BigDecimal
        -sugarPer100g: BigDecimal
        +update(values) void
    }
    class DataInitializer {
        +seedFoods(foods) CommandLineRunner
    }
    class ApiExceptionHandler {
        +missing(exception, request) ResponseEntity
        +invalid(exception, request) ResponseEntity
    }
    class FoodNotFoundException {
        +FoodNotFoundException(id)
    }
    class MethodArgumentNotValidException {
        <<exception>>
    }
    FoodController ..> CreateFoodRequest : validates request
    FoodController --> FoodService : delegates
    FoodController ..> Food : maps request to entity
    FoodService --> FoodRepository : reads and writes
    FoodService ..> Food : business data
    FoodService ..> FoodNotFoundException : missing ID
    FoodRepository --> Food : persists
    DataInitializer --> FoodRepository : seeds catalog
    DataInitializer ..> Food : creates missing foods
    ApiExceptionHandler ..> FoodNotFoundException : maps to 404
    ApiExceptionHandler ..> MethodArgumentNotValidException : maps to 400
    FoodRepository --|> JpaRepository
```

## 3. Meal recommendation and logging sequence

Source: [03-meal-sequence.mmd](03-meal-sequence.mmd)

```mermaid
sequenceDiagram
    actor Student
    participant UI as React application
    participant Local as Browser localStorage
    participant API as Spring Boot API
    participant Controller as FoodController
    participant Service as FoodService
    participant Repo as FoodRepository
    database SQLite
    Student->>UI: Open Overview
    UI->>Local: Read profile, journal, theme, and budget
    UI->>API: GET /api/foods
    API->>Controller: Route catalog request
    Controller->>Service: searchFoods(null)
    Service->>Repo: findAll()
    Repo->>SQLite: SELECT foods
    SQLite-->>Repo: Food rows
    Repo-->>Service: List of Food
    Service-->>Controller: Catalog
    Controller-->>UI: 200 JSON food list
    UI->>UI: Calculate recipe nutrition and recommendation groups locally
    UI-->>Student: Show daily totals and matching meal ideas
    Student->>UI: Choose food, grams, meal, and date
    UI->>UI: Validate portion is within 1-2,000 g
    alt Invalid portion
        UI-->>Student: Show validation notice
    else Valid portion
        UI->>UI: Calculate portion nutrition from per-100 g values
        UI->>Local: Save updated nuri-meals journal
        Local-->>UI: Write completed
        UI->>UI: Recompute totals for selected date
        UI-->>Student: Show updated meal log and totals
    end
    Note over UI,Local: Meal entries and recommendations are browser-side; logging does not write to the API or SQLite.
```

## 4. Data-flow diagram

Source: [04-data-flow.mmd](04-data-flow.mmd)

```mermaid
flowchart LR
    student([Student])
    subgraph browser["Browser"]
        ui[React interface]
        calc[Filter catalog and calculate portions, totals, and recipe groups]
        recipes[Curated recipe definitions]
        local[(localStorage: profile, meal entries, demo state, theme, budget)]
        assets[Bundled food photos and local illustrations]
    end
    subgraph backend["Local Spring Boot process"]
        endpoint[Food REST endpoints]
        controller[FoodController]
        validation[Request validation]
        service[FoodService]
        repository[FoodRepository and JPA]
    end
    apiClient[Local HTTP API client]
    database[(data/nurihub.db: foods)]
    student -->|Search, browse, log, configure| ui
    ui <-->|Read and save browser-only settings and journal| local
    ui -->|GET /api/foods at startup| endpoint
    apiClient -->|GET, POST, PUT, DELETE foods| endpoint
    endpoint --> controller
    controller --> validation
    validation --> service
    service --> repository
    repository <-->|Food records| database
    repository --> service
    service --> controller
    controller -->|JSON catalog or API result| ui
    ui -->|Catalog, search text, and recipe ingredients| calc
    recipes -->|Curated portions and rules| calc
    calc -->|Nutrition totals and recommendation groups| ui
    assets -->|Local static image files| ui
```

## 5. Activity diagram

Source: [05-activity.mmd](05-activity.mmd)

```mermaid
flowchart TD
    open([Open Overview])
    readLocal[Read browser profile and meal journal]
    fetch[Request food catalog from local API]
    loaded{Catalog response valid?}
    error[Show catalog error state]
    derive[Calculate recipe nutrition and recommendation groups]
    show[Display daily totals and meal ideas]
    choose[Select a food to log]
    input[Enter grams, meal, and date]
    valid{Portion is 1-2,000 g?}
    correct[Show validation notice and correct input]
    calculate[Calculate nutrients from per-100 g values]
    save[Append meal entry to browser localStorage]
    refresh[Recompute and display selected-date totals]
    finish([Finish])
    open --> readLocal --> fetch --> loaded
    loaded -- No --> error --> finish
    loaded -- Yes --> derive --> show --> choose --> input --> valid
    valid -- No --> correct --> input
    valid -- Yes --> calculate --> save --> refresh --> finish
```

## 6. Database ERD

Source: [06-erd.mmd](06-erd.mmd)

```mermaid
erDiagram
    FOOD {
        integer id PK
        string name
        string category
        string description
        decimal calories_per100g
        decimal protein_per100g
        decimal carbs_per100g
        decimal fat_per100g
        decimal fiber_per100g
        decimal sugar_per100g
        string origin_country
    }
```

There are no relationships between persisted entities because the current database has only one
entity. Meal entries are not stored in SQLite.

## 7. Physical SQLite schema

Source: [07-physical-schema.mmd](07-physical-schema.mmd)

```mermaid
erDiagram
    foods {
        INTEGER id PK "JPA-generated primary key"
        VARCHAR_255 name "NOT NULL"
        VARCHAR_80 category "NOT NULL DEFAULT Other"
        VARCHAR_500 description "NULL"
        NUMERIC_38_2 calories_per100g "NULL"
        NUMERIC_38_2 protein_per100g "NULL"
        NUMERIC_38_2 carbs_per100g "NULL"
        NUMERIC_38_2 fat_per100g "NULL"
        NUMERIC_38_2 fiber_per100g "NULL"
        NUMERIC_38_2 sugar_per100g "NULL"
        VARCHAR_255 origin_country "NULL"
    }
```

This reflects the current `data/nurihub.db` table definition. SQLite reports an `INTEGER` primary
key for `id`; the JPA identity strategy generates its values. Hibernate's SQLite dialect declares
the other types shown above. The food name uses the default JPA string length of 255 characters;
request validation limits newly submitted names to 120 characters.
