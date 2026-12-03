# TRAVELENS — Tourism Destination Review Analyzer

Aspect-based tourism sentiment mining and destination decision-support platform built with **FastAPI**, **SQLAlchemy 2.0**, **scikit-learn (TF-IDF + Multinomial Logistic Regression)**, and **React 19 + Vite 8 + Recharts**.

## Key Features

- **9-Aspect Sentiment Breakdown**: Decomposes reviews across Attractions, Food, Cleanliness, Price, Crowd, Safety, Transport, Accommodation, and Hospitality with clause-level negation handling (`"not clean"` -> Negative).
- **Interactive Review Analyzer (`/analyze`)**: Runs live TF-IDF + Logistic Regression sentiment inference, confidence scoring, and per-aspect extraction on user-entered review text.
- **Destination Explorer & Deep Analytics (`/explore`, `/destinations/:id`)**: Full-text search, category/region/budget filters, paginated & aspect-filterable reviews, TF-IDF keyphrases, and monthly sentiment trends.
- **Side-by-Side Comparison & Trip Planner (`/compare`, `/plan`)**: Differential aspect scoring across two destinations plus weighted priority-slider recommendations (`1–5` scales).
- **Auth, Bookmarks & Feedback Reporting (`/login`, `/saved`)**: Stateless HS256 JWT authentication (`PyJWT`), `bcrypt` password hashing (UTF-8 <= 72-byte enforced), saved destination shortlists, and rate-limited issue reporting.

## Architecture & Evaluation

See [docs/TECHNICAL_OVERVIEW.md](docs/TECHNICAL_OVERVIEW.md), [docs/SYSTEM_ARCHITECTURE.md](docs/SYSTEM_ARCHITECTURE.md), and [docs/ASTMA_MODEL_EVALUATION.md](docs/ASTMA_MODEL_EVALUATION.md).

### Classifier Benchmark (`argilla/tripadvisor-hotel-reviews`, `CC-BY-NC-4.0`)

Trained on 6,000 balanced samples (2,000 positive / 2,000 neutral / 2,000 negative) and evaluated on 1,200 held-out test reviews (80/20 split):

| Metric | Result (1,200 Test Samples) |
| --- | --- |
| Accuracy | **74.50%** |
| Macro Precision | **0.7467** |
| Macro Recall | **0.7450** |
| Macro F1-Score | **0.7458** |

### Dataset Provenance & Honest Scope

- **Sentiment Classifier Training**: Derived from `argilla/tripadvisor-hotel-reviews` on Hugging Face (`CC-BY-NC-4.0`). Large raw/processed extracts (~19.7 MB) are excluded from git; see [backend/data/README.md](backend/data/README.md) to reproduce them via `python -m app.ml.ingestion`.
- **Destination Catalog Reviews**: Seeded catalog records are explicitly labeled `data_source="curated_demonstration_corpus"` in `reviews` for demonstration and educational evaluation—this application does **not** scrape live TripAdvisor pages or integrate a live external travel API.

## Tech Stack

- **Frontend**: React 19.2, Vite 8.3, React Router 7, Recharts, Lucide React, Oxlint
- **Backend**: Python 3.12, FastAPI, Uvicorn, SQLAlchemy 2.0, Alembic, Pydantic v2, PyJWT, bcrypt
- **ML & NLP**: scikit-learn (TF-IDF + Logistic Regression), Joblib, pandas, numpy

## Screenshots

| Landing & Search | Destination Exploration | Aspect Consensus |
| :---: | :---: | :---: |
| ![Home](docs/screenshots/01_homepage.png) | ![Explore](docs/screenshots/02_explore_destinations.png) | ![Aspect Analysis](docs/screenshots/05_destination_aspect_analysis.png) |

| Destination Comparison | Personalized Recommendations |
| :---: | :---: |
| ![Compare](docs/screenshots/07_destination_comparison.png) | ![Recommendations](docs/screenshots/09_personalized_recommendations.png) |

## Local Setup

### Windows (PowerShell)

```powershell
git clone https://github.com/Tejas190605/travelens-tourism-review-analyzer.git
cd travelens-tourism-review-analyzer

# 1. Backend
cd backend
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item ..\.env.example .\.env
python scripts/seed_db.py
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload

# 2. Frontend (new terminal)
cd frontend
npm install
npm run dev
```

### macOS / Linux

```bash
git clone https://github.com/Tejas190605/travelens-tourism-review-analyzer.git
cd travelens-tourism-review-analyzer

cd backend && python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp ../.env.example .env
python scripts/seed_db.py
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload

# New terminal:
cd frontend && npm install && npm run dev
```

## Verification

```powershell
# Backend (from repo root)
.\backend\.venv\Scripts\python.exe -m compileall backend\app backend\scripts -q
.\backend\.venv\Scripts\python.exe -m pytest -q

# Frontend (from frontend/)
npm run lint
npm run build
```
