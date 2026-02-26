from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import shap
import matplotlib
matplotlib.use('Agg')   # IMPORTANT for server environments
import matplotlib.pyplot as plt
import io
import base64
import numpy as np

app = Flask(__name__)
CORS(app)

# -----------------------------
# Load Model, Explainer & Encoders
# -----------------------------
model = joblib.load("model.pkl")
explainer = joblib.load("explainer.pkl")
encoders = joblib.load("encoders.pkl")

# -----------------------------
# Prediction Route
# -----------------------------
@app.route("/api/predict", methods=["GET", "POST"])
def predict():
    try:
        data = request.json
        print("Received JSON:", data)

        # -----------------------------
        # Expected Feature Order
        # -----------------------------
        expected_columns = [
            "Age_Group",
            "Gender",
            "Daily_Screen_Time",
            "Primary_Platform",
            "Ad_Frequency",
            "Ad_Type",
            "Ad_Persuasiveness"
        ]

        # -----------------------------
        # Convert JSON to DataFrame
        # -----------------------------
        input_df = pd.DataFrame([data])
        input_df = input_df[expected_columns]

        # -----------------------------
        # Apply Label Encoding
        # -----------------------------
        for column in expected_columns:
            if column in encoders:
                input_df[column] = encoders[column].transform(input_df[column])

        # -----------------------------
        # Prediction
        # -----------------------------
        prediction_encoded = model.predict(input_df)[0]
        probabilities = model.predict_proba(input_df)[0]
        confidence = float(np.max(probabilities))

        # Decode prediction
        prediction = encoders["Concern_Level"].inverse_transform(
            [prediction_encoded]
        )[0]

        # -----------------------------
        # SHAP Explanation (FIXED)
        # -----------------------------
        shap_values = explainer(input_df)

        # For multi-class models:
        # shape = (1 sample, 7 features, 3 classes)
        predicted_class_index = prediction_encoded

        # Extract SHAP values only for predicted class
        single_shap = shap_values[0, :, predicted_class_index]

        plt.figure()
        shap.plots.waterfall(single_shap, show=False)

        buffer = io.BytesIO()
        plt.savefig(buffer, format="png", bbox_inches="tight")
        plt.close()
        buffer.seek(0)

        shap_image = base64.b64encode(buffer.read()).decode("utf-8")

        return jsonify({
            "prediction": prediction,
            "confidence": round(confidence, 2),
            "shap_plot": shap_image
        })

    except Exception as e:
        print("ERROR:", str(e))
        return jsonify({"error": str(e)}), 500


# -----------------------------
# Other Routes
# -----------------------------
@app.route('/api/insights', methods=['GET'])
def insights():
    return jsonify({
        "total_predictions": 120,
        "high_risk_percentage": 32,
        "average_confidence": 0.88
    })


@app.route('/api/metrics', methods=['GET'])
def metrics():
    return jsonify({
        "random_forest": {
            "accuracy": 0.91,
            "precision": 0.89,
            "recall": 0.87,
            "f1_score": 0.88
        }
    })


@app.route('/api/analytics', methods=['GET'])
def analytics():
    return jsonify({
        "total_predictions": 100,
        "concern_distribution": {
            "Low": 30,
            "Medium": 45,
            "High": 25
        },
        "age_distribution": {
            "13-15": 35,
            "16-18": 40,
            "19": 25
        },
        "gender_distribution": {
            "Male": 55,
            "Female": 45
        },
        "platform_distribution": {
            "YouTube": 30,
            "Instagram": 25,
            "TV": 20,
            "Multiple": 25
        },
        "recent_predictions": [
            {
                "age_group": "16-18",
                "gender": "Male",
                "prediction": "High",
                "confidence": 89,
                "created_at": "2025-05-01"
            },
            {
                "age_group": "13-15",
                "gender": "Female",
                "prediction": "Medium",
                "confidence": 76,
                "created_at": "2025-05-02"
            }
        ]
    })


if __name__ == '__main__':
    app.run(debug=True, port=5000)