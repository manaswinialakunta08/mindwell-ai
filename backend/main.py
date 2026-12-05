from contextlib import asynccontextmanager
import sys
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

BACKEND_ROOT = Path(__file__).resolve().parent
if str(BACKEND_ROOT) not in sys.path:
    sys.path.insert(0, str(BACKEND_ROOT))

from config import settings
from routes.health import router as health_router
from routes.model_info import router as model_info_router
from routes.prediction import router as prediction_router
from services.model_loader import model_store


@asynccontextmanager
async def lifespan(_app: FastAPI):
    model_store.load()
    yield


app = FastAPI(
    title=settings.APP_NAME,
    description=(
        "Publicly accessible FastAPI backend serving the preserved Random Forest "
        "student mental health prediction pipeline. No authentication or database required."
    ),
    version=settings.APP_VERSION,
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

app.include_router(health_router)
app.include_router(model_info_router)
app.include_router(prediction_router)
