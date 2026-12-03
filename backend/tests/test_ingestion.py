import pandas as pd
from app.core.config import settings
from app.ml.ingestion import download_and_ingest_dataset


def test_sample_processed_dataset_schema_and_balance():
    sample_file = settings.DATA_DIR / "processed" / "sample_reviews_processed.csv"
    assert sample_file.exists()

    df = pd.read_csv(sample_file)
    assert {"review_text", "rating", "sentiment"}.issubset(df.columns)
    assert df["review_text"].isna().sum() == 0
    assert df["rating"].isna().sum() == 0
    assert df["sentiment"].isna().sum() == 0
    assert df["rating"].min() >= 1
    assert df["rating"].max() <= 5

    counts = df["sentiment"].value_counts().to_dict()
    assert counts.get("negative") == 10
    assert counts.get("neutral") == 10
    assert counts.get("positive") == 10
    assert len(df) == 30


def test_ingestion_pipeline_offline_balancing_and_filtering(monkeypatch, tmp_path):
    rows = []
    # Build 12 valid samples per sentiment plus dirty rows (missing, duplicate, too short)
    for i in range(12):
        rows.append({"text": f"Wonderful sightseeing tour and clean hotel stay #{i}.", "prediction": [{"label": 5}]})
        rows.append({"text": f"Average transit timing and standard meal option #{i}.", "prediction": [{"label": 3}]})
        rows.append({"text": f"Dirty restroom and overpriced metered taxi ride #{i}.", "prediction": [{"label": 1}]})
    rows.append({"text": "Wonderful sightseeing tour and clean hotel stay #0.", "prediction": [{"label": 5}]})  # duplicate
    rows.append({"text": "Short text", "prediction": [{"label": 4}]})  # < 20 chars
    rows.append({"text": None, "prediction": [{"label": 5}]})  # missing review

    monkeypatch.setattr("app.ml.ingestion.pd.read_parquet", lambda _url: pd.DataFrame(rows))

    raw_out = tmp_path / "raw.csv"
    proc_out = tmp_path / "processed.csv"
    metrics_out = tmp_path / "metrics.json"

    df_out, metrics = download_and_ingest_dataset(
        target_samples_per_class=10,
        raw_output_path=raw_out,
        processed_output_path=proc_out,
        metrics_output_path=metrics_out,
    )

    assert raw_out.exists()
    assert proc_out.exists()
    assert metrics_out.exists()
    assert len(df_out) == 30
    assert metrics["duplicate_reviews_removed"] == 1
    assert metrics["missing_reviews_handled"] == 1
    assert metrics["sentiment_distribution"] == {"positive": 10, "neutral": 10, "negative": 10} or set(metrics["sentiment_distribution"].values()) == {10}


def test_sentiment_label_mapping():
    def map_rating(r):
        if r in (1, 2):
            return "negative"
        elif r == 3:
            return "neutral"
        elif r in (4, 5):
            return "positive"
        return "neutral"

    assert map_rating(1) == "negative"
    assert map_rating(2) == "negative"
    assert map_rating(3) == "neutral"
    assert map_rating(4) == "positive"
    assert map_rating(5) == "positive"
