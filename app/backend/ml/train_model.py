import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
import joblib

import os
import pandas as pd

BASE_DIR = os.path.dirname(__file__)           # backend/ml
DATA_PATH = os.path.join(BASE_DIR, "..", "data", "context_aware_stress_dataset.csv")

data = pd.read_csv(DATA_PATH)


X = data.drop("stress_level", axis=1)
y = data["stress_level"]

le = LabelEncoder()
y_encoded = le.fit_transform(y)

X_train, X_test, y_train, y_test = train_test_split(
    X, y_encoded, test_size=0.2, random_state=42
)

model = RandomForestClassifier(
    n_estimators=150,
    random_state=42
)

model.fit(X_train, y_train)

joblib.dump(model, "context_stress_model.pkl")
joblib.dump(le, "label_encoder.pkl")

print("✅ Model trained and saved")
