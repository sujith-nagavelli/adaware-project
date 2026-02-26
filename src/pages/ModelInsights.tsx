import { useEffect, useState } from "react";

interface ModelMetrics {
  random_forest: {
    accuracy: number;
    precision: number;
    recall: number;
    f1_score: number;
  };
}

export default function ModelInsights() {
  const [metrics, setMetrics] = useState<ModelMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/metrics");

        if (!response.ok) {
          throw new Error("Backend server not responding");
        }

        const data = await response.json();
        setMetrics(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch model metrics"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
  }, []);

  if (loading) {
    return <div style={{ padding: "20px" }}>Loading model metrics...</div>;
  }

  if (error) {
    return (
      <div style={{ padding: "20px", color: "red" }}>
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  if (!metrics || !metrics.random_forest) {
    return (
      <div style={{ padding: "20px" }}>
        No model metrics available.
      </div>
    );
  }

  const rf = metrics.random_forest;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Model Insights</h1>

      <div style={{ marginTop: "20px", fontSize: "18px" }}>
        <p>
          <strong>Accuracy:</strong> {(rf.accuracy * 100).toFixed(2)}%
        </p>

        <p>
          <strong>Precision:</strong> {(rf.precision * 100).toFixed(2)}%
        </p>

        <p>
          <strong>Recall:</strong> {(rf.recall * 100).toFixed(2)}%
        </p>

        <p>
          <strong>F1 Score:</strong> {(rf.f1_score * 100).toFixed(2)}%
        </p>
      </div>
    </div>
  );
}