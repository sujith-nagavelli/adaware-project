import pandas as pd
import numpy as np
import joblib
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score,precision_score,recall_score,f1_score
import shap

print("✅ Loading dataset")

df = pd.read_csv("data.csv")

# ================= FEATURE ENGINEERING =================

# CLEAN AGE COLUMN FIRST
df["Age"] = df["Age"].astype(str).str.extract(r'(\d+)')
df["Age"] = pd.to_numeric(df["Age"], errors="coerce")

df["Age_Group"] = df["Age"].apply(
    lambda x: "13-15" if x <= 15 else "16-18"
)

df["Daily_Screen_Time"] = df[
    "Exposure to Food Advertisements"
].apply(lambda x: "<2 hrs" if x=="Low" else "2-5 hrs")

df["Primary_Platform"] = df[
    "On which platforms do you mostly see food advertisements?"
]

df["Ad_Frequency"] = df[
    "After watching unhealthy food advertisements, how often do you feel like trying those foods?"
]

df["Ad_Type"] = df[
    "Which type of food advertisements do you see most often?"
]

df["Ad_Persuasiveness"] = df[
    " How emotionally appealing do you find these food advertisements?"
]

df["Concern_Level"] = df[
    "How concerned are you about unhealthy food advertisements targeting adolescents?"
]

df = df[[
    "Age_Group",
    "Gender",
    "Daily_Screen_Time",
    "Primary_Platform",
    "Ad_Frequency",
    "Ad_Type",
    "Ad_Persuasiveness",
    "Concern_Level"
]]

df.dropna(inplace=True)

print("✅ Cleaned Columns:", df.columns)

# ================= ENCODING =================

encoders = {}

for col in df.columns:
    le = LabelEncoder()
    df[col] = le.fit_transform(df[col])
    encoders[col] = le

X = df.drop("Concern_Level", axis=1)
y = df["Concern_Level"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# ================= MODELS =================

rf = RandomForestClassifier(n_estimators=150)
rf.fit(X_train, y_train)

lr = LogisticRegression(max_iter=1000)
lr.fit(X_train, y_train)

# ================= METRICS =================

rf_pred = rf.predict(X_test)
lr_pred = lr.predict(X_test)

metrics = {
    "rf_accuracy": accuracy_score(y_test, rf_pred),
    "rf_precision": precision_score(y_test, rf_pred, average="weighted"),
    "rf_recall": recall_score(y_test, rf_pred, average="weighted"),
    "rf_f1": f1_score(y_test, rf_pred, average="weighted"),

    "lr_accuracy": accuracy_score(y_test, lr_pred),
    "lr_precision": precision_score(y_test, lr_pred, average="weighted"),
    "lr_recall": recall_score(y_test, lr_pred, average="weighted"),
    "lr_f1": f1_score(y_test, lr_pred, average="weighted"),
}

joblib.dump(metrics, "metrics.pkl")

# ================= SHAP =================

explainer = shap.TreeExplainer(rf)
joblib.dump(explainer, "explainer.pkl")

joblib.dump(rf, "rf_model.pkl")
joblib.dump(lr, "lr_model.pkl")
joblib.dump(encoders, "encoders.pkl")
joblib.dump(list(X.columns), "features.pkl")

print("🎉 FINAL TRAINING COMPLETED")
print(metrics)