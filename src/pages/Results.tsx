import { PredictionResult } from "../types";

interface ResultsProps {
  result: PredictionResult | null;
  onNavigate: (page: string) => void;
}

export default function Results({ result, onNavigate }: ResultsProps) {

  if (!result) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>No prediction available.</h2>
        <button
          onClick={() => onNavigate("predict")}
          style={{
            marginTop: "10px",
            padding: "8px 16px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Go Back to Predict
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Prediction Results</h1>

      <div style={{ marginTop: "20px" }}>
        <h2>Prediction:</h2>
        <p style={{ fontSize: "20px", fontWeight: "bold" }}>
          {result.prediction}
        </p>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h2>Confidence:</h2>
        <p style={{ fontSize: "18px" }}>
          {(result.confidence * 100).toFixed(2)}%
        </p>
      </div>

      {result.shap_plot && (
        <div style={{ marginTop: "30px" }}>
          <h3>Feature Impact (SHAP)</h3>
          <img
            src={`data:image/png;base64,${result.shap_plot}`}
            alt="SHAP Explanation"
            style={{ width: "100%", borderRadius: "8px", border: "1px solid #ccc" }}
          />
        </div>
      )}

      <div style={{ marginTop: "30px" }}>
        <button
          onClick={() => onNavigate("predict")}
          style={{
            padding: "10px 20px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Make Another Prediction
        </button>
      </div>
    </div>
  );
}