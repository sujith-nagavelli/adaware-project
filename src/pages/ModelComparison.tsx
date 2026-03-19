import { Card, CardContent } from "@/components/ui/card";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

export default function ModelComparison() {
  const data = [
    { metric: "Accuracy", rf: 92, gb: 89, lr: 81 },
    { metric: "Precision", rf: 90, gb: 87, lr: 79 },
    { metric: "Recall", rf: 88, gb: 85, lr: 76 },
    { metric: "F1 Score", rf: 91, gb: 88, lr: 78 },
    { metric: "Stability", rf: 93, gb: 86, lr: 80 },
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <h1 className="text-4xl font-bold">Model Performance Lab</h1>

      <Card className="shadow-xl border-0">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold mb-4">
            Algorithm Comparative Radar
          </h2>

          <ResponsiveContainer width="100%" height={400}>
            <RadarChart data={data}>
              <PolarGrid />
              <PolarAngleAxis dataKey="metric" />
              <Tooltip />
              <Radar name="Random Forest" dataKey="rf" strokeWidth={2} />
              <Radar name="Gradient Boosting" dataKey="gb" strokeWidth={2} />
              <Radar name="Logistic Regression" dataKey="lr" strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0">
        <CardContent className="p-6 text-gray-600">
          Random Forest demonstrates superior robustness and balanced learning
          capability, while Gradient Boosting provides competitive precision.
          Logistic Regression offers interpretability but comparatively lower
          predictive power for nonlinear behavioural patterns.
        </CardContent>
      </Card>
    </div>
  );
}