import pandas as pd
import joblib
import matplotlib.pyplot as plt
import seaborn as sns

print("✅ Loading dataset")

df = pd.read_csv("data.csv")

# ===== CLEAN AGE =====
df["Age"] = df["Age"].astype(str).str.extract(r'(\d+)')
df["Age"] = pd.to_numeric(df["Age"], errors="coerce")

df["Age_Group"] = df["Age"].apply(
    lambda x: "13-15" if x <= 15 else "16-18"
)

# ===== CREATE RESEARCH FEATURES =====
df["Daily_Screen_Time"] = df["Exposure to Food Advertisements"]

df["Primary_Platform"] = df[
    "On which platforms do you mostly see food advertisements?"
]

df["Ad_Frequency"] = df["Exposure to Food Advertisements"]

df["Ad_Type"] = df[
    "Which type of food advertisements do you see most often?"
]

df["Ad_Persuasiveness"] = df[
    " How emotionally appealing do you find these food advertisements?"
]

df["Concern_Level"] = df[
    "How concerned are you about unhealthy food advertisements targeting adolescents?"
]

# ⭐ VERY IMPORTANT
df = df.dropna()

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

print("✅ Final columns ready")

# ===== ENCODE =====
encoders = joblib.load("encoders.pkl")

for col in df.columns:
    df[col] = encoders[col].transform(df[col])

X = df.drop("Concern_Level", axis=1)
y = df["Concern_Level"]

rf = joblib.load("rf_model.pkl")

pred = rf.predict(X)

# ===== CONFUSION MATRIX =====
cm = pd.crosstab(y, pred)

plt.figure(figsize=(6,5))
sns.heatmap(cm, annot=True, fmt="d", cmap="Blues")

plt.title("Random Forest Confusion Matrix")
plt.xlabel("Predicted")
plt.ylabel("Actual")

plt.tight_layout()
plt.savefig("confusion.png")

print("🎉 CONFUSION MATRIX GENERATED SUCCESSFULLY")