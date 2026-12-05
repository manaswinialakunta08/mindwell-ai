# MindWell AI — Student Mental Health Prediction System

[![Python](https://img.shields.io/badge/Python-3.11%2B-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-API-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=20232A)](https://react.dev/)
[![Machine Learning](https://img.shields.io/badge/Machine%20Learning-Random%20Forest-6B5B95)](https://scikit-learn.org/)
[![Frontend Deployment](https://img.shields.io/badge/Frontend-Vercel-black?logo=vercel&logoColor=white)](https://vercel.com/)
[![Backend Deployment](https://img.shields.io/badge/Backend-Render-46E3B7?logo=render&logoColor=20232A)](https://render.com/)

MindWell AI is a full-stack student wellness project that estimates a mental health score from reported academic habits, lifestyle patterns, and social media use. A React interface collects an assessment, and a FastAPI service validates the inputs and returns a prediction from a trained Random Forest regression pipeline.

The project is intended for educational and wellness-awareness use. It does not diagnose mental health conditions or replace professional care.

## Live Demo

| Service | Link |
|---|---|
| Frontend | `https://<your-vercel-deployment>.vercel.app` *(deployment URL not provided)* |
| Backend API | [mindwell-ai-1.onrender.com](https://mindwell-ai-1.onrender.com) |
| Interactive API docs | [mindwell-ai-1.onrender.com/docs](https://mindwell-ai-1.onrender.com/docs) |

## Project Overview

Students' routines can involve many factors—from sleep and activity to study demands and social media habits. MindWell AI provides a structured way to reflect on those reported habits and see a model-generated score based on patterns in the project's student survey dataset.

The user completes a multi-step assessment in the frontend. The frontend sends the form data to the backend's prediction endpoint. FastAPI validates the request, the prediction service prepares the features expected by the saved model pipeline, and the Random Forest regressor generates a score. The result page displays that score, dataset context, and general wellness suggestions returned by the API.

## Key Features

- Guided student information and lifestyle assessment.
- Mental health score prediction through a trained machine learning model.
- Results view with the predicted score, dataset percentile/context, and wellness insights.
- Dashboard for reviewing saved assessments and habit trends.
- Assessment history stored in the user's browser; no account or application database is required.
- Separate wellness guide with general suggestions for sleep, stress, movement, and digital habits.
- Interactive API documentation provided by FastAPI.

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React 18, JavaScript, Vite, React Router, Tailwind CSS |
| User interface and charts | Framer Motion, Three.js / React Three Fiber, Recharts |
| Backend | Python, FastAPI, Pydantic, Uvicorn |
| Machine learning and data | Scikit-learn, Pandas, NumPy, Joblib |
| Deployment | Vercel (frontend), Render (backend) |

## Machine Learning

MindWell AI uses a trained `RandomForestRegressor` in a serialized Scikit-learn pipeline. The model artifact is `Mental_Health_Model.pkl`; the source dataset is `Student Social Media And Mental Health Impact.csv`. The exploratory and training notebook is `PredictingStudentMentalHealth.ipynb`.

The prediction target is `Mental_Health_Score`. The assessment supplies the following 12 features:

| Feature group | Inputs |
|---|---|
| Student profile | Age, gender, country, academic level |
| Digital habits | Most-used platform, purpose of use, average daily usage hours, daily phone unlocks |
| Daily routine | Study hours, physical activity hours, sleep hours per night |
| Self-reported wellbeing | Stress level |

The API schema validates the submitted values and categories. The prediction service maps the country input to the country grouping expected by the saved model pipeline, then arranges the feature values in the pipeline's expected order before inference. The model pipeline is loaded when the backend starts. The response includes a predicted score and, when the dataset is available, context such as its percentile within the dataset's scores.

No accuracy, R², MAE, RMSE, or other model evaluation results are reported here.

## System Architecture

```mermaid
flowchart LR
    U[User] --> RF[React Frontend]
    RF -->|Assessment request| API[FastAPI Backend]
    API --> PP[Input Validation and Preprocessing]
    PP --> ML[Trained Random Forest Model]
    ML --> PR[Prediction Result]
    PR --> RF
```

## Project Structure

```text
mindwell-ai/
├── backend/
│   ├── __init__.py
│   ├── routes/
│   │   ├── __init__.py
│   │   ├── health.py
│   │   ├── model_info.py
│   │   └── prediction.py
│   ├── schemas/
│   │   ├── __init__.py
│   │   └── prediction_schema.py
│   ├── services/
│   │   ├── __init__.py
│   │   ├── model_loader.py
│   │   └── prediction_service.py
│   ├── tests/
│   │   └── test_api.py
│   ├── config.py
│   ├── main.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   │   └── human-brain.jpg
│   │   ├── components/
│   │   │   ├── three/
│   │   │   │   ├── HumanBrainScene.jsx
│   │   │   │   └── ThreeCanvasShell.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── PageTransition.jsx
│   │   ├── hooks/
│   │   │   └── useAssessmentHistory.js
│   │   ├── layouts/
│   │   │   └── MainLayout.jsx
│   │   ├── pages/
│   │   │   ├── AboutPage.jsx
│   │   │   ├── AssessmentPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── HomePage.jsx
│   │   │   ├── ResultsPage.jsx
│   │   │   └── WellnessPage.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── storage.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vercel.json
│   └── vite.config.js
├── Mental_Health_Model.pkl
├── PredictingStudentMentalHealth.ipynb
├── Student Social Media And Mental Health Impact.csv
├── .env.example
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Python 3.11 or newer
- Node.js and npm
- Git

### 1. Clone the repository

```powershell
git clone https://github.com/manaswinialakunta08/mindwell-ai.git
Set-Location mindwell-ai
```

### 2. Create the backend environment and install dependencies

From the repository root, run:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r backend\requirements.txt
```

### 3. Start the FastAPI backend

Keep the terminal at the repository root:

```powershell
python -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

The backend expects the model and dataset files in the repository root by default. Local API documentation is available at [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs).

### 4. Install and start the frontend

Open a second PowerShell terminal:

```powershell
Set-Location mindwell-ai\frontend
npm ci
npm run dev
```

Open the local Vite URL shown in the terminal (by default, [http://localhost:5173](http://localhost:5173)). During local development, Vite proxies `/api` requests to the backend at `http://127.0.0.1:8000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Reports service status and whether the model and dataset loaded. |
| `GET` | `/api/model-info` | Returns model and target names, expected features, categorical options, and dataset summary. |
| `POST` | `/api/predict` | Validates an assessment and returns a score prediction with dataset context and wellness insights. |

The API docs at [`/docs`](https://mindwell-ai-1.onrender.com/docs) provide interactive request schemas and response examples. The prediction endpoint accepts the 12 assessment inputs listed in [Machine Learning](#machine-learning); invalid inputs are rejected by request validation.

## Deployment

### Backend — Render

Create a Render Web Service for the repository with the repository root as its root directory. Install backend dependencies with:

```text
pip install -r backend/requirements.txt
```

Use the following start command:

```text
python -m uvicorn backend.main:app --host 0.0.0.0 --port $PORT
```

Configure the backend's allowed CORS origins to include the deployed frontend origin. The running backend is available at [https://mindwell-ai-1.onrender.com](https://mindwell-ai-1.onrender.com).

### Frontend — Vercel

Import the repository into Vercel and set the project root directory to `frontend`. Use the Vite build command (`npm run build`) and the generated `dist` directory as the output. Set the frontend's `VITE_API_URL` deployment environment variable to the Render backend origin. The repository includes `frontend/vercel.json` for client-side route rewrites.

## Disclaimer

MindWell AI produces an estimate from self-reported lifestyle inputs and patterns in a student survey dataset. Results are informational and educational only. They are not a clinical assessment, diagnosis, or treatment recommendation, and must not be used as a substitute for advice or care from a qualified mental health professional. If you have concerns about your mental health, contact a qualified healthcare professional or an appropriate support service.

## License

No license is currently specified. Add a license before using or distributing this project outside the repository owner.
