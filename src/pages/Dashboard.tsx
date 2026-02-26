import { useState, useEffect } from 'react';
import { Users, TrendingUp, Activity, PieChart } from 'lucide-react';
import { AnalyticsData } from '../types';

export default function Dashboard() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/analytics');
      if (response.ok) {
        const data = await response.json();
        setAnalytics(data);
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p className="text-slate-600">Loading analytics...</p>
      </div>
    );
  }

  if (!analytics || analytics.total_predictions === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p className="text-slate-600 mb-4">No prediction data available yet.</p>
        <p className="text-sm text-slate-500">Analytics will appear once predictions are made.</p>
      </div>
    );
  }

  const concernColors = {
    Low: { bg: 'bg-green-500', text: 'text-green-600' },
    Medium: { bg: 'bg-yellow-500', text: 'text-yellow-600' },
    High: { bg: 'bg-red-500', text: 'text-red-600' },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Analytics Dashboard</h1>
        <p className="text-slate-600">Comprehensive insights from prediction data</p>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <Users className="h-8 w-8 text-blue-500" />
            <div className="bg-blue-100 px-3 py-1 rounded-full">
              <span className="text-xs font-semibold text-blue-600">Total</span>
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900">{analytics.total_predictions}</p>
          <p className="text-sm text-slate-600 mt-1">Total Predictions</p>
        </div>

        {Object.entries(analytics.concern_distribution).map(([level, count]) => {
          const color = concernColors[level as keyof typeof concernColors];
          return (
            <div key={level} className="bg-white rounded-xl shadow-md p-6 border border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <Activity className={`h-8 w-8 ${color.text}`} />
                <div className={`${color.bg} px-3 py-1 rounded-full`}>
                  <span className="text-xs font-semibold text-white">{level}</span>
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-900">{count}</p>
              <p className="text-sm text-slate-600 mt-1">
                {((count / analytics.total_predictions) * 100).toFixed(1)}% of total
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center space-x-2">
            <PieChart className="h-6 w-6 text-blue-500" />
            <span>Concern Level Distribution</span>
          </h2>
          <div className="space-y-4">
            {Object.entries(analytics.concern_distribution).map(([level, count]) => {
              const percentage = (count / analytics.total_predictions) * 100;
              const color = concernColors[level as keyof typeof concernColors];
              return (
                <div key={level}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-semibold text-slate-700">{level} Concern</span>
                    <span className="text-slate-600">
                      {count} ({percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="bg-slate-100 rounded-full h-3">
                    <div
                      className={`${color.bg} h-3 rounded-full transition-all`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center space-x-2">
            <TrendingUp className="h-6 w-6 text-emerald-500" />
            <span>Age Group Distribution</span>
          </h2>
          <div className="space-y-4">
            {Object.entries(analytics.age_distribution).map(([age, count]) => {
              const percentage = (count / analytics.total_predictions) * 100;
              return (
                <div key={age}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-semibold text-slate-700">{age}</span>
                    <span className="text-slate-600">
                      {count} ({percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="bg-slate-100 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-emerald-500 to-teal-500 h-3 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Gender Distribution</h2>
          <div className="space-y-4">
            {Object.entries(analytics.gender_distribution).map(([gender, count]) => {
              const percentage = (count / analytics.total_predictions) * 100;
              return (
                <div key={gender}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-semibold text-slate-700">{gender}</span>
                    <span className="text-slate-600">
                      {count} ({percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="bg-slate-100 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-violet-500 to-purple-500 h-3 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Platform Distribution</h2>
          <div className="space-y-4">
            {Object.entries(analytics.platform_distribution).map(([platform, count]) => {
              const percentage = (count / analytics.total_predictions) * 100;
              return (
                <div key={platform}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-semibold text-slate-700">{platform}</span>
                    <span className="text-slate-600">
                      {count} ({percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="bg-slate-100 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-orange-500 to-amber-500 h-3 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Recent Predictions</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Age Group</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Gender</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Prediction</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Confidence</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Date</th>
              </tr>
            </thead>
            <tbody>
              {analytics.recent_predictions.map((pred, index) => {
                const color = concernColors[pred.prediction as keyof typeof concernColors];
                return (
                  <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4 text-sm text-slate-700">{pred.age_group}</td>
                    <td className="py-3 px-4 text-sm text-slate-700">{pred.gender}</td>
                    <td className="py-3 px-4">
                      <span className={`${color.bg} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
                        {pred.prediction}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-700">
                      {pred.confidence.toFixed(1)}%
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-600">
                      {new Date(pred.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}