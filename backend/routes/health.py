from fastapi import APIRouter

from config import settings
from schemas.prediction_schema import HealthResponse
from services.model_loader import model_store

router = APIRouter(prefix="/api", tags=["Health"])


@router.get("/health", response_model=HealthResponse)
async def health_check() -> HealthResponse:
    """Return backend health and model readiness without exposing local file paths."""
    return HealthResponse(
        status="ok" if model_store.model_loaded else "degraded",
        service=settings.APP_NAME,
        version=settings.APP_VERSION,
        model_loaded=model_store.model_loaded,
        dataset_loaded=model_store.dataset_loaded,
    )
