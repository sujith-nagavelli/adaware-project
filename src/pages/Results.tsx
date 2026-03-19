import { PredictionResult } from "../types";

interface ResultsProps {
  result: PredictionResult | null;
  onNavigate: (page: string) => void;
}

export default function Results({ result, onNavigate }: ResultsProps) {

  if (!result) {
    return (
      <div className="max-w-3xl mx-auto p-10 text-center">
        <h2 className="text-2xl font-semibold mb-4">
          No prediction available
        </h2>

        <button
          onClick={() => onNavigate("predict")}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Go Back to Predict
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-10">

      <h1 className="text-4xl font-bold mb-10">
        AI Prediction Results
      </h1>

      <div className="bg-white shadow rounded-xl p-6 mb-8">
        <h2 className="text-xl text-slate-500 mb-2">
          Predicted Concern Level
        </h2>

        <p className="text-3xl font-bold text-blue-700">
          {result.prediction}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-10">

        <div className="bg-white shadow rounded-xl p-6 text-center">
          <h3 className="text-lg font-semibold mb-4">
            Random Forest Confidence
          </h3>

          <p className="text-4xl font-bold text-blue-600">
            {(result.rf_confidence * 100).toFixed(2)}%
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6 text-center">
          <h3 className="text-lg font-semibold mb-4">
            Logistic Regression Confidence
          </h3>

          <p className="text-4xl font-bold text-green-600">
            {(result.lr_confidence * 100).toFixed(2)}%
          </p>
        </div>

      </div>

      {result.shap_plot && (
        <div className="bg-white shadow rounded-xl p-6 mb-10">
          <h3 className="text-xl font-semibold mb-4">
            Explainability — Feature Contribution (SHAP)
          </h3>

          <img
            src={`data:image/png;base64,${result.shap_plot}`}
            className="w-full rounded-lg border"
          />
        </div>
      )}

      <div className="text-center">
        <button
          onClick={() => onNavigate("predict")}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg"
        >
          Make Another Prediction
        </button>
      </div>

    </div>
  );
}