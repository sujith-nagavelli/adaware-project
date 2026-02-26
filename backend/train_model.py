import pandas as pd
import shap
import joblib
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder

# ----------------------------
# Load Dataset
# ----------------------------
df = pd.read_csv("AdAware_Final_Dataset.csv")

print("Columns in dataset:", df.columns)

# ----------------------------
# Encode categorical columns
# ----------------------------
label_encoders = {}

for column in df.columns:
    if df[column].dtype == 'object':
        le = LabelEncoder()
        df[column] = le.fit_transform(df[column])
        label_encoders[column] = le

# Save encoders
joblib.dump(label_encoders, "encoders.pkl")

# ----------------------------
# Features and Target
# ----------------------------
target_column = "Concern_Level"

X = df.drop(target_column, axis=1)
y = df[target_column]

# ----------------------------
# Train/Test Split
# ----------------------------
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# ----------------------------
# Train Model
# ----------------------------
model = RandomForestClassifier(random_state=42)
model.fit(X_train, y_train)

# Save model
joblib.dump(model, "model.pkl")

# ----------------------------
# Create SHAP Explainer
# ----------------------------
explainer = shap.TreeExplainer(model)
joblib.dump(explainer, "explainer.pkl")

print("✅ Model, SHAP Explainer & Encoders Saved Successfully!")