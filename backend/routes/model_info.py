from fastapi import APIRouter

from schemas.prediction_schema import ModelInfoResponse
from services.model_loader import (
    EDUCATIONAL_DISCLAIMER,
    INPUT_FEATURES,
    TOP_COUNTRIES,
    model_store,
)

router = APIRouter(prefix="/api", tags=["Model Info"])


@router.get("/model-info", response_model=ModelInfoResponse)
async def get_model_info() -> ModelInfoResponse:
    """Return preserved model details, expected features, valid categories, and dataset stats."""
    return ModelInfoResponse(
        model_name="MindWell Student Mental Health Predictor",
        algorithm="RandomForestRegressor (Scikit-learn Pipeline)",
        target_name="Mental_Health_Score",
        input_features=INPUT_FEATURES,
        pipeline_features=model_store.pipeline_features,
        categorical_options={
            "Gender": ["Female", "Male"],
            "Academic_Level": ["High School", "Undergraduate", "Graduate"],
            "Most_Used_Platform": [
                "Instagram",
                "TikTok",
                "Facebook",
                "LinkedIn",
                "YouTube",
                "Twitter",
                "Snapchat",
                "WhatsApp",
                "LINE",
                "VKontakte",
                "KakaoTalk",
                "WeChat",
            ],
            "Purpose_Of_Use": ["Entertainment", "Education", "Networking", "News"],
            "Stress_Level": ["Low", "Medium", "High", "Very High"],
        },
        countries=model_store.countries,
        grouped_countries=sorted(TOP_COUNTRIES),
        dataset_summary=model_store.dataset_summary,
        disclaimer=EDUCATIONAL_DISCLAIMER,
    )
