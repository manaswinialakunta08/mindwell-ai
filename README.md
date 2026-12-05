# MindWell AI

[![Python](https://img.shields.io/badge/Python-3.11%2B-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115%2B-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=20232A)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)

MindWell AI is a full-stack, educational wellness assessment application that estimates a student's mental health score from lifestyle, academic, and demographic inputs. It combines a modern React interface with a FastAPI backend and a preserved Scikit-learn Random Forest pipeline.

> **Important:** MindWell AI is not a medical device and does not provide diagnosis or treatment recommendations. It is intended only for educational and wellness-awareness purposes.

---

## Highlights

- Interactive 12-factor student wellness assessment
- Real Scikit-learn model inference through a REST API
- Validated request and response schemas
- Dataset percentile and personalized wellness insights
- Responsive interface with React, Three.js, and Framer Motion
- Local assessment history with no account or database required
- Educational disclaimer clearly displayed throughout the application
- Swagger/OpenAPI documentation and automated API tests

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, React Router, Tailwind CSS |
| Visualization | Three.js, React Three Fiber, Drei, Recharts |
| Animation | Framer Motion |
| Backend | Python, FastAPI, Pydantic, Uvicorn |
| Machine Learning | Scikit-learn, Pandas, NumPy, Joblib |
| Testing | Pytest, FastAPI TestClient |
| Deployment | Vercel and Render-compatible |

## System Overview

```text
React / Vite Frontend
        |
        | HTTP: /api/*
        v
FastAPI Backend
        |
        | Pydantic validation
        v
Prediction Service
        |
        | Joblib
        v
Random Forest Pipeline
```

The frontend uses the Vite development proxy for `/api` requests. In production, `VITE_API_URL` is used to connect the frontend to the deployed backend.

## Machine Learning Model

The original model and research assets are retained in the repository root:

| Asset | Description |
|---|---|
| `Mental_Health_Model.pkl` | Scikit-learn pipeline containing preprocessing and `RandomForestRegressor(random_state=42)` |
| `Student Social Media And Mental Health Impact.csv` | Source dataset containing 5,000 records and 4,998 unique records |
| `PredictingStudentMentalHealth.ipynb` | Exploration, preprocessing, model comparison, and training notebook |

The training results reported by the project are:

- **Test R-squared:** `0.881`
- **Mean absolute error:** `0.306`
- **Target:** `Mental_Health_Score`
- **Observed target range:** `3.6`–`9.4`

> Model metrics describe the supplied dataset and do not guarantee accuracy for every real-world population.

### Assessment Inputs

The API accepts 12 inputs:

| Category | Features |
|---|---|
| Demographics | Age, Gender, Country |
| Academic profile | Academic Level, Study Hours |
| Digital habits | Most Used Platform, Purpose of Use, Daily Usage Hours, Daily Unlocks |
| Wellbeing factors | Physical Activity Hours, Sleep Hours, Stress Level |

Countries outside the 10 most frequent groups in the dataset are mapped to `Other`.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Check API and loaded asset status |
| `GET` | `/api/model-info` | Retrieve model metadata, valid categories, and dataset statistics |
| `POST` | `/api/predict` | Generate a validated mental health score estimate |
| `GET` | `/docs` | Interactive Swagger documentation |
| `GET` | `/openapi.json` | OpenAPI specification |

Example prediction request:

```json
{
  "Age": 21,
  "Gender": "Male",
  "Country": "India",
  "Academic_Level": "Undergraduate",
  "Most_Used_Platform": "Instagram",
  "Purpose_Of_Use": "Entertainment",
  "Avg_Daily_Usage_Hours": 4.0,
  "Daily_Unlocks": 134,
  "Study_Hours": 4.5,
  "Physical_Activity_Hours": 2.2,
  "Sleep_Hours_Per_Night": 7.0,
  "Stress_Level": "Medium"
}
```

## Running Locally

### Prerequisites

- Python 3.11 or newer
- Node.js 18 or newer
- npm

### 1. Clone the repository

```powershell
git clone https://github.com/manaswinialakunta08/mindwell-ai.git
cd mindwell-ai
```

### 2. Start the backend

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r backend\requirements.txt
python -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

Backend URLs:

- API: `http://127.0.0.1:8000`
- Swagger UI: `http://127.0.0.1:8000/docs`
- Health check: `http://127.0.0.1:8000/api/health`

### 3. Start the frontend

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

The Vite development server proxies `/api` requests to `http://127.0.0.1:8000`. No frontend environment variable is required for local development.

## Environment Configuration

Backend `.env` values:

```dotenv
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
MODEL_PATH=./Mental_Health_Model.pkl
DATASET_PATH=./Student Social Media And Mental Health Impact.csv
```

Frontend production `.env` values:

```dotenv
VITE_API_URL=https://your-render-service.onrender.com
```

Templates are provided in `.env.example` and `frontend/.env.example`.

## Testing

Run the backend test suite from the repository root:

```powershell
python -m pytest backend\tests -v
```

Create a production frontend bundle:

```powershell
cd frontend
npm run build
```

## Deployment

### Backend on Render

1. Create a new Render Web Service from this repository.
2. Set the root directory to the repository root.
3. Use `pip install -r backend/requirements.txt` as the build command.
4. Use `uvicorn backend.main:app --host 0.0.0.0 --port $PORT` as the start command.
5. Set `CORS_ORIGINS` to the deployed frontend origin.

### Frontend on Vercel

1. Import the repository into Vercel.
2. Set the root directory to `frontend`.
3. Use the Vite framework preset.
4. Set `VITE_API_URL` to the deployed Render service URL.

The frontend includes SPA route rewrites in `frontend/vercel.json`.

## Project Structure

```text
mindwell-ai/
├── backend/
│   ├── routes/
│   ├── schemas/
│   ├── services/
│   ├── tests/
│   ├── config.py
│   ├── main.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── layouts/
│   │   └── pages/
│   ├── package.json
│   └── vite.config.js
├── Mental_Health_Model.pkl
├── PredictingStudentMentalHealth.ipynb
├── Student Social Media And Mental Health Impact.csv
├── .env.example
└── README.md
```

## Privacy and Safety

- Assessment history is stored in the browser rather than on a central database.
- The application does not require registration or authentication.
- Do not enter real names, identifiers, or sensitive personal information into the assessment.
- Results should not replace professional mental health support or clinical assessment.

## Contributing

Contributions are welcome. Before submitting a pull request:

1. Create a focused branch for the change.
2. Run the backend tests.
3. Build the frontend successfully.
4. Document any new environment variables or API behavior.

## License

No license is currently specified. Add a license before using or distributing this project outside the repository owner.
