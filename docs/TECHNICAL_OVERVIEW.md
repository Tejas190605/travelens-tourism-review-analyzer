# TRAVELENS — Technical Overview

## Architecture

TRAVELENS decomposes tourism feedback into 9 deterministic aspect polarities alongside supervised TF-IDF + Logistic Regression sentiment prediction.

```mermaid
flowchart LR
    Client["React 19 + Vite 8 SPA<br/>(Home, Explore, Compare, Plan, Analyze, Saved)"] -->|"HTTP REST / Bearer JWT"| API["FastAPI Service (/api)<br/>destinations, reviews, analysis, recommendations, feedback, auth"]
    API --> NLP["ML & ASTMA Pipeline<br/>Contraction + Negation Preprocessor<br/>TF-IDF + Logistic Regression"]
    API --> Aspects["9-Aspect Lexicon & Negation Parser<br/>(Attractions, Food, Cleanliness, Price, Crowd, Safety, Transport, Accommodation, Hospitality)"]
    API --> DB[("SQLAlchemy 2.0 DB<br/>(SQLite / PostgreSQL)<br/>destinations, reviews, review_aspects, users, saved_destinations, issue_reports")]
```

## Key Implementation Details

- **Grouped Aggregation (`backend/app/api/destinations.py`, `saved_destinations.py`)**: Computes per-destination review counts and average ratings using SQL `GROUP BY` aggregates instead of per-row N+1 queries.
- **Paginated Aspect Filtering (`backend/app/api/reviews.py`)**: Filters reviews by aspect, sentiment, and rating via SQLAlchemy predicates with explicit `limit`/`offset` pagination.
- **Hardened Auth & Validation (`backend/app/core/config.py`, `security.py`, `feedback.py`, `analysis.py`)**:
  - Enforces non-default `SECRET_KEY` (>= 32 chars) in `production`.
  - Validates UTF-8 password byte length (`<= 72` bytes) prior to `bcrypt` hashing to prevent 500 crashes.
  - Enforces server-side `VALID_ISSUE_TYPES` allowlist on `/api/feedback/report` and consistent 404 handling on `/api/destinations/{id}/keywords`.
- **Reproducible Dataset Handling (`backend/data/README.md`, `app/ml/ingestion.py`)**: Large raw/processed TripAdvisor extracts (~19.7 MB, CC-BY-NC-4.0) are excluded from git; tests run offline against a balanced 30-row fixture (`sample_reviews_processed.csv`) and monkeypatched parquet ingestion, while `python -m app.ml.ingestion` downloads the full 6,000-sample balanced benchmark.
