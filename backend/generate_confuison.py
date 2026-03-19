import pandas as pd
import joblib
from sklearn.metrics import confusion_matrix
import json

print("✅ Loading dataset")

df = pd.read_csv("data.csv")

# ---------- TARGET ----------

target = "How concerned are you about unhealthy food advertisements targeting adolescents?"

# ---------- FEATURE ENGINEERING ----------

df["Age"] = pd.to_numeric(df["Age"], errors="coerce")
df["Age_Group"] = df["Age"].apply(lambda x: "13-15" if x <= 15 else "16-18")

df["Daily_Screen_Time"] = df["Exposure to Food Advertisements"]
df["Primary_Platform"] = df["On which platforms do you mostly see food advertisements?"]
df["Ad_Frequency"] = df["After watching unhealthy food advertisements, how often do you feel like trying those foods?"]
df["Ad_Type"] = df["Which type of food advertisements do you see most often?"]
df["Ad_Persuasiveness"] = df[" How emotionally appealing do you find these food advertisements?"]
df["Concern_Level"] = df[target]

# ---------- CLEAN ----------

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

df = df.dropna()

print("✅ Columns ready for model")

# ---------- NORMALIZE TEXT ----------

for col in df.columns:
    df[col] = df[col].astype(str).str.strip()

# ---------- LOAD MODEL ----------

rf = joblib.load("rf_model.pkl")

# ---------- LOAD ENCODERS ----------

encoders = joblib.load("encoders.pkl")

# ---------- TRANSFORM ----------

for col in df.columns:
    df[col] = df[col].apply(lambda x: x if x in encoders[col].classes_ else encoders[col].classes_[0])
    df[col] = encoders[col].transform(df[col])

X = df.drop("Concern_Level", axis=1)
y = df["Concern_Level"]

pred = rf.predict(X)

cm = confusion_matrix(y, pred)

joblib.dump(cm.tolist(), "confusion.pkl")

print("🎉 CONFUSION MATRIX GENERATED")
