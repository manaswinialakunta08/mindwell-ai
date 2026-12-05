from fastapi import APIRouter, HTTPException, status

from schemas.prediction_schema import PredictionInput, PredictionResponse
from services.model_loader import model_store
from services.prediction_service import prediction_service

router = APIRouter(prefix="/api", tags=["Prediction"])


@router.post("/predict", response_model=PredictionResponse)
async def predict_score(payload: PredictionInput) -> PredictionResponse:
    """Validate 12 student lifestyle features and run real Random Forest inference."""
    if not model_store.model_loaded:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Machine learning model is not loaded.",
        )

    try:
        return prediction_service.predict(payload)
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=str(exc),
        ) from exc
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Prediction inference encountered an unexpected error.",
        ) from exc
