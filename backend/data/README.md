# Dataset Storage & Reproducibility

- `seed/destinations_seed.csv` & `seed/reviews_seed.csv`: Lightweight curated demonstration catalog seed files (`data_source="curated_demonstration_corpus"`).
- `raw/tourism_sentiment_training.csv`: Lightweight 150-sample labeled starter training CSV.
- `processed/sample_reviews_processed.csv`: Balanced 30-sample fixture (10 negative, 10 neutral, 10 positive) used for fast CI and schema verification.

## Downloading the Full Sentiment Benchmark Corpus

The 6,000-sample balanced benchmark (drawn from `argilla/tripadvisor-hotel-reviews`, licensed under **CC-BY-NC-4.0**) is intentionally excluded from version control to avoid large binary/CSV repository bloat (~19.7 MB). Reproduce it locally at any time from `backend/`:

```powershell
.\.venv\Scripts\python.exe -m app.ml.ingestion
```

This writes `backend/data/raw/tripadvisor_reviews_raw.csv`, `backend/data/processed/tripadvisor_reviews_processed.csv`, and `backend/models/dataset_metrics.json`.
