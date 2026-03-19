import pandas as pd
import joblib
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score

rf = joblib.load("rf_model.pkl")
lr = joblib.load("lr_model.pkl")
features = joblib.load("features.pkl")
encoders = joblib.load("encoders.pkl")

df = pd.read_csv("data.csv")   # ← your dataset file

# keep only model columns
df = df[features + ["Concern_Level"]]

# encode
for col in df.columns:
    le = encoders[col]
    df[col] = le.transform(df[col])

X = df[features]
y = df["Concern_Level"]

rf_pred = rf.predict(X)
lr_pred = lr.predict(X)

metrics = {
    "rf_accuracy": accuracy_score(y, rf_pred),
    "rf_precision": precision_score(y, rf_pred, average="weighted", zero_division=0),
    "rf_recall": recall_score(y, rf_pred, average="weighted", zero_division=0),
    "rf_f1": f1_score(y, rf_pred, average="weighted", zero_division=0),

    "lr_accuracy": accuracy_score(y, lr_pred),
    "lr_precision": precision_score(y, lr_pred, average="weighted", zero_division=0),
    "lr_recall": recall_score(y, lr_pred, average="weighted", zero_division=0),
    "lr_f1": f1_score(y, lr_pred, average="weighted", zero_division=0),
}

joblib.dump(metrics, "metrics.pkl")

print("✅ Metrics File Created Successfully")
print(metrics)