from fastapi import APIRouter
from ml.predictor import predict_stress

router = APIRouter(prefix="/analyze", tags=["AI Analysis"])

@router.post("/")
def analyze(payload: dict):
    features = payload["features"]

    feature_vector = [
        features["depression_score"],
        features["anxiety_score"],
        features["stress_score"],
        features["total_score"],
    ]

    label, confidence = predict_stress(feature_vector)

    return {
        "stress_level": label,
        "confidence": confidence,
        "disclaimer": "This is not a medical diagnosis. AI is for screening only."
    }
