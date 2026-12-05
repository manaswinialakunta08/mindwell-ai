from pathlib import Path
from typing import Any, Dict, List, Optional

import joblib
import numpy as np
import pandas as pd

from config import settings

TOP_COUNTRIES = {
    "Australia",
    "Canada",
    "France",
    "Germany",
    "India",
    "Mexico",
    "Other",
    "Turkey",
    "UK",
    "USA",
}

INPUT_FEATURES = [
    "Age",
    "Gender",
    "Country",
    "Academic_Level",
    "Most_Used_Platform",
    "Purpose_Of_Use",
    "Avg_Daily_Usage_Hours",
    "Daily_Unlocks",
    "Study_Hours",
    "Physical_Activity_Hours",
    "Sleep_Hours_Per_Night",
    "Stress_Level",
]

PIPELINE_FEATURE_ORDER = [
    "Study_Hours",
    "Age",
    "Avg_Daily_Usage_Hours",
    "Daily_Unlocks",
    "Physical_Activity_Hours",
    "Sleep_Hours_Per_Night",
    "Stress_Level",
    "Gender",
    "Academic_Level",
    "Most_Used_Platform",
    "Purpose_Of_Use",
    "Grouped_country",
]

EDUCATIONAL_DISCLAIMER = (
    "This score is a machine-learning prediction based on everyday lifestyle "
    "patterns from student survey data (score range: 3.6 to 9.4). It is an "
    "educational wellness reflection—not a medical diagnosis—and should not "
    "replace advice from a qualified professional."
)


class ModelStore:
    """Holds the loaded ML pipeline and read-only dataset statistics in memory."""

    def __init__(self) -> None:
        self.model: Any = None
        self.model_loaded: bool = False
        self.dataset_loaded: bool = False
        self.pipeline_features: List[str] = list(PIPELINE_FEATURE_ORDER)
        self.dataset_scores: Optional[np.ndarray] = None
        self.countries: List[str] = sorted(TOP_COUNTRIES)
        self.dataset_summary: Dict[str, Any] = {}

    def load(
        self,
        model_path: Optional[Path] = None,
        dataset_path: Optional[Path] = None,
    ) -> None:
        resolved_model = model_path or settings.MODEL_PATH
        resolved_dataset = dataset_path or settings.DATASET_PATH

        if not resolved_model.exists():
            raise FileNotFoundError("Trained model artifact could not be located.")

        self.model = joblib.load(resolved_model)
        self.model_loaded = True

        if hasattr(self.model, "feature_names_in_"):
            self.pipeline_features = [str(c) for c in self.model.feature_names_in_]

        if resolved_dataset.exists():
            self._compute_dataset_summary(resolved_dataset)
            self.dataset_loaded = True

    def _compute_dataset_summary(self, dataset_path: Path) -> None:
        raw_df = pd.read_csv(dataset_path)
        clean_df = raw_df.drop_duplicates().copy()
        clean_df["Physical_Activity_Hours"] = clean_df[
            "Physical_Activity_Hours"
        ].clip(lower=0)

        scores = clean_df["Mental_Health_Score"].to_numpy(dtype=float)
        self.dataset_scores = scores
        self.countries = sorted(raw_df["Country"].dropna().unique().tolist())

        # Platform breakdown
        platform_group = (
            clean_df.groupby("Most_Used_Platform")
            .agg(
                count=("Mental_Health_Score", "count"),
                avg_score=("Mental_Health_Score", "mean"),
                avg_usage=("Avg_Daily_Usage_Hours", "mean"),
            )
            .reset_index()
            .sort_values("count", ascending=False)
        )
        platform_stats = [
            {
                "platform": str(row["Most_Used_Platform"]),
                "count": int(row["count"]),
                "avg_score": round(float(row["avg_score"]), 2),
                "avg_usage_hours": round(float(row["avg_usage"]), 2),
            }
            for _, row in platform_group.iterrows()
        ]

        # Stress level breakdown
        stress_stats = []
        for level in ["Low", "Medium", "High", "Very High"]:
            sub = clean_df[clean_df["Stress_Level"] == level]
            if len(sub) > 0:
                stress_stats.append(
                    {
                        "stress_level": level,
                        "count": int(len(sub)),
                        "avg_score": round(float(sub["Mental_Health_Score"].mean()), 2),
                        "avg_sleep_hours": round(
                            float(sub["Sleep_Hours_Per_Night"].mean()), 2
                        ),
                        "avg_usage_hours": round(
                            float(sub["Avg_Daily_Usage_Hours"].mean()), 2
                        ),
                    }
                )

        # Histogram bins
        counts, edges = np.histogram(scores, bins=10, range=(3.5, 9.5))
        score_distribution = [
            {
                "range": f"{edges[i]:.1f}-{edges[i + 1]:.1f}",
                "midpoint": round(float((edges[i] + edges[i + 1]) / 2), 2),
                "count": int(counts[i]),
            }
            for i in range(len(counts))
        ]

        corr = clean_df.select_dtypes(include="number").corr()["Mental_Health_Score"]

        self.dataset_summary = {
            "raw_records": int(len(raw_df)),
            "unique_records": int(len(clean_df)),
            "country_count": int(raw_df["Country"].nunique()),
            "target_stats": {
                "min": round(float(np.min(scores)), 2),
                "max": round(float(np.max(scores)), 2),
                "mean": round(float(np.mean(scores)), 2),
                "median": round(float(np.median(scores)), 2),
                "std": round(float(np.std(scores)), 2),
                "p25": round(float(np.percentile(scores, 25)), 2),
                "p75": round(float(np.percentile(scores, 75)), 2),
            },
            "feature_averages": {
                "Age": round(float(clean_df["Age"].mean()), 1),
                "Avg_Daily_Usage_Hours": round(
                    float(clean_df["Avg_Daily_Usage_Hours"].mean()), 2
                ),
                "Daily_Unlocks": round(float(clean_df["Daily_Unlocks"].mean()), 1),
                "Study_Hours": round(float(clean_df["Study_Hours"].mean()), 2),
                "Physical_Activity_Hours": round(
                    float(clean_df["Physical_Activity_Hours"].mean()), 2
                ),
                "Sleep_Hours_Per_Night": round(
                    float(clean_df["Sleep_Hours_Per_Night"].mean()), 2
                ),
            },
            "correlations": {
                "Avg_Daily_Usage_Hours": round(float(corr["Avg_Daily_Usage_Hours"]), 3),
                "Daily_Unlocks": round(float(corr["Daily_Unlocks"]), 3),
                "Sleep_Hours_Per_Night": round(float(corr["Sleep_Hours_Per_Night"]), 3),
                "Study_Hours": round(float(corr["Study_Hours"]), 3),
                "Physical_Activity_Hours": round(
                    float(corr["Physical_Activity_Hours"]), 3
                ),
                "Age": round(float(corr["Age"]), 3),
            },
            "model_metrics": {
                "test_r2": 0.881,
                "test_mae": 0.306,
                "test_mse": 0.175,
                "n_estimators": 100,
                "split": "70% Train / 30% Test",
            },
            "platform_stats": platform_stats,
            "stress_stats": stress_stats,
            "score_distribution": score_distribution,
        }


model_store = ModelStore()
