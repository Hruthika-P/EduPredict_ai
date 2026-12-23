from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import Ridge

app = FastAPI(title="EduPredict AI ML Engine (PS-EDU-03)")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Train synthetic student outcome models on startup
rng = np.random.default_rng(42)
N = 1200
att = rng.uniform(40, 100, N)
ass = rng.uniform(30, 100, N)
hrs = rng.uniform(2, 35, N)
quiz = rng.uniform(30, 100, N)
lms = rng.uniform(10, 100, N)

X_train = np.column_stack([att, ass, hrs, quiz, lms])
hrs_norm = np.minimum(100, (hrs / 22.0) * 100.0)
y_score = (0.24 * att + 0.25 * ass + 0.15 * hrs_norm + 0.26 * quiz + 0.10 * lms) + rng.normal(0, 2.5, N)
y_score = np.clip(y_score, 25, 99)
y_at_risk = (y_score < 68).astype(int)

grade_model = Ridge(alpha=1.0).fit(X_train, y_score)
risk_clf = RandomForestClassifier(n_estimators=120, max_depth=7, random_state=42).fit(X_train, y_at_risk)


class PredictRequest(BaseModel):
    attendance: float
    assignments: float
    study_hours: float
    quiz_avg: float
    lms_score: float
    high_threshold: float = 60.0
    med_threshold: float = 30.0


@app.get("/api/health")
def health():
    return {"status": "online", "model": "RandomForest + Ridge (PS-EDU-03)"}


@app.post("/api/predict")
def predict(req: PredictRequest):
    features = np.array([[req.attendance, req.assignments, req.study_hours, req.quiz_avg, req.lms_score]])
    pred_score = float(np.clip(grade_model.predict(features)[0], 20, 99.5))
    risk_prob = int(round(risk_clf.predict_proba(features)[0][1] * 100))
    risk_prob = max(3, min(97, risk_prob))
    success_prob = 100 - risk_prob

    if risk_prob >= req.high_threshold:
        level = "High"
    elif risk_prob >= req.med_threshold:
        level = "Medium"
    else:
        level = "Low"

    return {
        "predicted_score": round(pred_score, 1),
        "risk_probability": risk_prob,
        "success_probability": success_prob,
        "risk_level": level,
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)