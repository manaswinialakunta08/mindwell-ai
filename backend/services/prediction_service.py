from datetime import datetime, timezone
from typing import Any, Dict, List
from uuid import uuid4

import pandas as pd

from schemas.prediction_schema import PredictionInput, PredictionResponse, WellnessInsight
from services.model_loader import (
    EDUCATIONAL_DISCLAIMER,
    TOP_COUNTRIES,
    model_store,
)


class PredictionService:
    """Generates real ML predictions using the preserved Random Forest pipeline."""

    @staticmethod
    def map_grouped_country(country: str) -> str:
        cleaned = country.strip()
        return cleaned if cleaned in TOP_COUNTRIES else "Other"

    @staticmethod
    def build_insights(payload: PredictionInput) -> List[WellnessInsight]:
        avgs = model_store.dataset_summary.get(
            "feature_averages",
            {
                "Avg_Daily_Usage_Hours": 5.08,
                "Daily_Unlocks": 171.5,
                "Study_Hours": 3.01,
                "Physical_Activity_Hours": 1.75,
                "Sleep_Hours_Per_Night": 6.63,
            },
        )
        insights: List[WellnessInsight] = []

        avg_usage = avgs["Avg_Daily_Usage_Hours"]
        if payload.Avg_Daily_Usage_Hours > avg_usage + 0.7:
            insights.append(
                WellnessInsight(
                    area="Digital Balance",
                    observation=(
                        f"You spend around {payload.Avg_Daily_Usage_Hours:.1f} hours a day on social "
                        f"media, which is higher than the typical student average ({avg_usage:.1f} hours)."
                    ),
                    suggestion=(
                        "Try setting gentle app time limits or keeping social apps paused during "
                        "study time and the hour before bed."
                    ),
                )
            )
        else:
            insights.append(
                WellnessInsight(
                    area="Digital Balance",
                    observation=(
                        f"Your daily social media time ({payload.Avg_Daily_Usage_Hours:.1f} hours) sits "
                        f"at or below the typical student average ({avg_usage:.1f} hours)."
                    ),
                    suggestion=(
                        "Keep protecting your screen boundaries so your time online stays intentional."
                    ),
                )
            )

        avg_sleep = avgs["Sleep_Hours_Per_Night"]
        if payload.Sleep_Hours_Per_Night < 7.0:
            insights.append(
                WellnessInsight(
                    area="Restful Sleep",
                    observation=(
                        f"You get about {payload.Sleep_Hours_Per_Night:.1f} hours of sleep most nights, "
                        f"slightly below what helps most students feel fully rested."
                    ),
                    suggestion=(
                        "A calm 30-minute wind-down away from bright screens before bed can make "
                        "falling asleep easier."
                    ),
                )
            )
        else:
            insights.append(
                WellnessInsight(
                    area="Restful Sleep",
                    observation=(
                        f"Getting {payload.Sleep_Hours_Per_Night:.1f} hours of sleep each night gives "
                        f"your body and mind steady time to recharge."
                    ),
                    suggestion=(
                        "Keeping a consistent sleep and wake time—even on weekends—helps maintain that rhythm."
                    ),
                )
            )

        if payload.Physical_Activity_Hours < 1.0:
            insights.append(
                WellnessInsight(
                    area="Daily Movement",
                    observation=(
                        f"You reported {payload.Physical_Activity_Hours:.1f} hours of physical activity "
                        f"each day, leaving room for a little more movement."
                    ),
                    suggestion=(
                        "Even a short 20-minute walk or gentle stretch between study blocks can lift energy."
                    ),
                )
            )
        else:
            insights.append(
                WellnessInsight(
                    area="Daily Movement",
                    observation=(
                        f"Spending {payload.Physical_Activity_Hours:.1f} hours moving each day supports "
                        f"both your mood and sleep quality."
                    ),
                    suggestion=(
                        "Pair regular movement with short posture and water breaks while studying."
                    ),
                )
            )

        if payload.Daily_Unlocks > 180 or payload.Stress_Level in ("High", "Very High"):
            insights.append(
                WellnessInsight(
                    area="Calm & Focus",
                    observation=(
                        f"Frequent phone checks ({payload.Daily_Unlocks} unlocks/day) or higher stress "
                        f"can make it harder to feel truly rested."
                    ),
                    suggestion=(
                        "Try muting non-urgent notifications and taking a few slow, deep breaths when "
                        "your day feels crowded."
                    ),
                )
            )
        else:
            insights.append(
                WellnessInsight(
                    area="Calm & Focus",
                    observation=(
                        "Your phone check-ins and recent stress level suggest a relatively steady daily pace."
                    ),
                    suggestion=(
                        "Continue making space for offline hobbies and unhurried breaks between classes."
                    ),
                )
            )

        return insights

    def predict(self, payload: PredictionInput) -> PredictionResponse:
        if not model_store.model_loaded or model_store.model is None:
            raise RuntimeError("Trained ML model is not loaded.")

        grouped_country = self.map_grouped_country(payload.Country)
        physical_activity = max(0.0, float(payload.Physical_Activity_Hours))

        row: Dict[str, Any] = {
            "Study_Hours": float(payload.Study_Hours),
            "Age": int(payload.Age),
            "Avg_Daily_Usage_Hours": float(payload.Avg_Daily_Usage_Hours),
            "Daily_Unlocks": int(payload.Daily_Unlocks),
            "Physical_Activity_Hours": physical_activity,
            "Sleep_Hours_Per_Night": float(payload.Sleep_Hours_Per_Night),
            "Stress_Level": payload.Stress_Level,
            "Gender": payload.Gender,
            "Academic_Level": payload.Academic_Level,
            "Most_Used_Platform": payload.Most_Used_Platform,
            "Purpose_Of_Use": payload.Purpose_Of_Use,
            "Grouped_country": grouped_country,
        }

        input_df = pd.DataFrame([row])[model_store.pipeline_features]
        raw_pred = float(model_store.model.predict(input_df)[0])
        predicted_score = round(raw_pred, 2)

        if model_store.dataset_scores is not None and len(model_store.dataset_scores) > 0:
            percentile = round(
                float((model_store.dataset_scores <= predicted_score).mean() * 100.0), 1
            )
        else:
            percentile = 50.0

        target_stats = model_store.dataset_summary.get(
            "target_stats",
            {"min": 3.6, "max": 9.4, "mean": 6.23, "median": 6.1},
        )
        feature_averages = model_store.dataset_summary.get("feature_averages", {})

        return PredictionResponse(
            id=str(uuid4()),
            input_features=payload.model_dump(),
            grouped_country=grouped_country,
            predicted_score=predicted_score,
            dataset_percentile=percentile,
            dataset_context={
                "target_stats": target_stats,
                "feature_averages": feature_averages,
            },
            insights=self.build_insights(payload),
            disclaimer=EDUCATIONAL_DISCLAIMER,
            created_at=datetime.now(timezone.utc),
        )


prediction_service = PredictionService()
