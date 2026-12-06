
import os
from pathlib import Path
from dotenv import load_dotenv

BACKEND_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BACKEND_DIR.parent

load_dotenv(BACKEND_DIR / ".env")
load_dotenv(PROJECT_ROOT / ".env")


class Settings:
    APP_NAME: str = "MindWell AI API"
    APP_VERSION: str = "1.0.0"

    MODEL_PATH: Path = Path(
        os.getenv("MODEL_PATH", str(PROJECT_ROOT / "Mental_Health_Model.pkl"))
    )

    DATASET_PATH: Path = Path(
        os.getenv(
            "DATASET_PATH",
            str(PROJECT_ROOT / "Student Social Media And Mental Health Impact.csv"),
        )
    )

    CORS_ORIGINS: list[str] = [
        origin.strip()
        for origin in os.getenv(
            "CORS_ORIGINS",
            "http://localhost:5173,"
            "http://127.0.0.1:5173,"
            "http://localhost:3000,"
            "https://mindwell-ai-frontend.vercel.app",
        ).split(",")
        if origin.strip()
    ]


settings = Settings()

