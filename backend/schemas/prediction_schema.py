from datetime import datetime
from typing import Any, Dict, List, Literal
from pydantic import BaseModel, Field, field_validator


GenderLiteral = Literal["Female", "Male"]
AcademicLevelLiteral = Literal["High School", "Undergraduate", "Graduate"]
PlatformLiteral = Literal[
    "Facebook",
    "Instagram",
    "KakaoTalk",
    "LINE",
    "LinkedIn",
    "Snapchat",
    "TikTok",
    "Twitter",
    "VKontakte",
    "WeChat",
    "WhatsApp",
    "YouTube",
]
PurposeLiteral = Literal["Education", "Entertainment", "Networking", "News"]
StressLevelLiteral = Literal["Low", "Medium", "High", "Very High"]


class PredictionInput(BaseModel):
    Age: int = Field(..., ge=15, le=60, description="Student age in years (dataset range: 18-24)")
    Gender: GenderLiteral
    Country: str = Field(..., min_length=2, max_length=80)
    Academic_Level: AcademicLevelLiteral
    Most_Used_Platform: PlatformLiteral
    Purpose_Of_Use: PurposeLiteral
    Avg_Daily_Usage_Hours: float = Field(..., ge=0.0, le=24.0)
    Daily_Unlocks: int = Field(..., ge=0, le=1000)
    Study_Hours: float = Field(..., ge=0.0, le=24.0)
    Physical_Activity_Hours: float = Field(..., ge=0.0, le=24.0)
    Sleep_Hours_Per_Night: float = Field(..., ge=0.0, le=24.0)
    Stress_Level: StressLevelLiteral

    @field_validator("Country")
    @classmethod
    def normalize_country(cls, v: str) -> str:
        cleaned = v.strip()
        if len(cleaned) < 2:
            raise ValueError("Country must be at least 2 characters.")
        return cleaned


class WellnessInsight(BaseModel):
    area: str
    observation: str
    suggestion: str


class PredictionResponse(BaseModel):
    id: str
    input_features: Dict[str, Any]
    grouped_country: str
    predicted_score: float
    dataset_percentile: float
    dataset_context: Dict[str, Any]
    insights: List[WellnessInsight]
    disclaimer: str
    created_at: datetime


class HealthResponse(BaseModel):
    status: str
    service: str
    version: str
    model_loaded: bool
    dataset_loaded: bool


class ModelInfoResponse(BaseModel):
    model_name: str
    algorithm: str
    target_name: str
    input_features: List[str]
    pipeline_features: List[str]
    categorical_options: Dict[str, List[str]]
    countries: List[str]
    grouped_countries: List[str]
    dataset_summary: Dict[str, Any]
    disclaimer: str
