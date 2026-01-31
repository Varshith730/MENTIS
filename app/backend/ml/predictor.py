import joblib
import os

# Absolute path fix (VERY IMPORTANT)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

model = joblib.load(os.path.join(BASE_DIR, "context_stress_model.pkl"))
label_encoder = joblib.load(os.path.join(BASE_DIR, "label_encoder.pkl"))

def predict_stress(features: list):
    """
    features = [age, gender_encoded, occupation_encoded, q1, q2, ...]
    """

    prediction = model.predict([features])[0]
    confidence = model.predict_proba([features])[0].max()

    stress_label = label_encoder.inverse_transform([prediction])[0]

    return {
        "label": stress_label,
        "confidence": round(confidence * 100, 2)
    }
