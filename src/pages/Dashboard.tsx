import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

export default function Dashboard() {

  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/analytics")
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data)
    return <div className="p-10 text-center">Loading analytics...</div>;

  const concernData = Object.entries(data.concern_distribution).map(
    ([name, value]: any) => ({ name, value })
  );

  const platformData = Object.entries(data.platform_distribution).map(
    ([name, value]: any) => ({ name, value })
  );

  const recent =
    data.recent_predictions.length > 0
      ? data.recent_predictions[data.recent_predictions.length - 1]
      : null;

  const COLORS = ["#2563eb", "#16a34a", "#dc2626"];

  return (
    <div className="max-w-7xl mx-auto p-10 space-y-10">

      <h1 className="text-4xl font-bold text-slate-800">
        Research Analytics Dashboard
      </h1>

      {/* KPI */}
      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="text-gray-500">Total Predictions</h3>
          <p className="text-4xl font-bold text-blue-600">
            {data.total_predictions}
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="text-gray-500">Recent Prediction</h3>
          <p className="text-2xl font-bold text-green-600">
            {recent ? recent.prediction : "N/A"}
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="text-gray-500">Concern Classes</h3>
          <p className="text-3xl font-bold text-purple-600">
            {Object.keys(data.concern_distribution).length}
          </p>
        </div>

      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-10">

        {/* PIE */}
        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="font-bold mb-4">
            Concern Level Distribution
          </h3>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={concernData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >
                {concernData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* BAR */}
        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="font-bold mb-4">
            Platform Exposure Analytics
          </h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={platformData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}
