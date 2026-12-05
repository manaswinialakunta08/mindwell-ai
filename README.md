# MindWell AI — Student Mental Health Prediction System

A publicly accessible, futuristic 3D AI web application that uses a preserved Scikit-learn Random Forest regression pipeline to predict a student's `Mental_Health_Score` from 12 digital lifestyle, academic, physical, and stress inputs—with **no registration, no login, and no database required**.

> **Educational Disclaimer:** MindWell AI provides statistical score estimates (observed dataset range: `3.6`–`9.4`) for educational and wellness-awareness purposes only. It is **not** a clinical diagnostic tool or medical service.

---

## Preserved Machine Learning Core

The original ML files in the project root remain untouched:
- `Mental_Health_Model.pkl` — `sklearn.pipeline.Pipeline` (`ColumnTransformer` + `RandomForestRegressor(random_state=42)`), test $R^2 = 0.881$, $\text{MAE} = 0.306$
- `Student Social Media And Mental Health Impact.csv` — 5,000 raw records (4,998 unique after deduplication) across 111 country values
- `PredictingStudentMentalHealth.ipynb` — model exploration, preprocessing, comparison, and training notebook

### Input Features (12)
1. `Age`
2. `Gender` (`Female`, `Male`)
3. `Country` (111 CSV countries; mapped to `Grouped_country`: top 10 or `Other`)
4. `Academic_Level` (`High School`, `Undergraduate`, `Graduate`)
5. `Most_Used_Platform` (`Instagram`, `TikTok`, `Facebook`, `LinkedIn`, `YouTube`, `Twitter`, `Snapchat`, `WhatsApp`, `LINE`, `VKontakte`, `KakaoTalk`, `WeChat`)
6. `Purpose_Of_Use` (`Entertainment`, `Education`, `Networking`, `News`)
7. `Avg_Daily_Usage_Hours`
8. `Daily_Unlocks`
9. `Study_Hours`
10. `Physical_Activity_Hours`
11. `Sleep_Hours_Per_Night`
12. `Stress_Level` (`Low`, `Medium`, `High`, `Very High`)

---

## Project Structure

```
Mentalhealthwellness/
├── Mental_Health_Model.pkl
├── PredictingStudentMentalHealth.ipynb
├── Student Social Media And Mental Health Impact.csv
├── .env.example
├── .gitignore
├── README.md
├── backend/
│   ├── main.py
│   ├── config.py
│   ├── requirements.txt
│   ├── routes/
│   │   ├── health.py
│   │   ├── model_info.py
│   │   └── prediction.py
│   ├── services/
│   │   ├── model_loader.py
│   │   └── prediction_service.py
│   ├── schemas/
│   │   └── prediction_schema.py
│   └── tests/
│       └── test_api.py
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── vercel.json
    ├── .env.example
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── layouts/MainLayout.jsx
        ├── services/{api.js,storage.js}
        ├── hooks/useAssessmentHistory.js
        ├── components/ (Navbar, Footer, PageTransition, three/*)
        └── pages/ (HomePage, AboutPage, AssessmentPage, ResultsPage, DashboardPage, WellnessPage)
```

---

## Running Locally (PowerShell)

### 1. Backend (FastAPI + Uvicorn)
```powershell
pip install -r backend\requirements.txt
python -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```
- Swagger Docs: `http://127.0.0.1:8000/docs`
- Health Check: `http://127.0.0.1:8000/api/health`
- Model Metadata: `http://127.0.0.1:8000/api/model-info`
- Run Tests: `pytest backend\tests -v`

### 2. Frontend (React + Vite + Three.js)
```powershell
cd frontend
npm install
npm run dev
```
- Open `http://localhost:5173` (Vite proxies `/api/*` automatically to `http://127.0.0.1:8000`).

---

## Deployment Instructions

### Backend on Render
1. Create a **New Web Service** from this repository with **Root Directory** set to repository root (so `Mental_Health_Model.pkl` and the CSV are accessible).
2. **Build Command:** `pip install -r backend/requirements.txt`
3. **Start Command:** `uvicorn backend.main:app --host 0.0.0.0 --port $PORT`
4. **Environment Variable:**
   - `CORS_ORIGINS=https://<your-vercel-app>.vercel.app`

### Frontend on Vercel
1. Import this repository in **Vercel** and set **Root Directory** to `frontend`.
2. Framework preset: **Vite** (`npm run build`, output directory `dist`).
3. **Environment Variable:**
   - `VITE_API_URL=https://<your-render-service>.onrender.com`
4. `frontend/vercel.json` handles SPA client-side route rewrites automatically.
