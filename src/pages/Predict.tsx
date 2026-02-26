import { useState } from 'react';
import { Loader2 } from 'lucide-react';

export default function Predict() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);

  const [formData, setFormData] = useState({
    age_group: '13-15',
    gender: 'Male',
    screen_time: '<2 hrs',
    platform: 'YouTube',
    ad_frequency: 'Rare',
    ad_type: 'Fast Food',
    ad_persuasiveness: 'Low',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('http://localhost:5000/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          Age_Group: formData.age_group,
          Gender: formData.gender,
          Daily_Screen_Time: formData.screen_time,
          Primary_Platform: formData.platform,
          Ad_Frequency: formData.ad_frequency,
          Ad_Type: formData.ad_type,
          Ad_Persuasiveness: formData.ad_persuasiveness,
        }),
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        throw new Error(data.error || 'Prediction failed');
      }

      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">
          Concern Level Assessment
        </h1>
        <p className="text-slate-600">
          Provide information about media exposure and advertising interaction
        </p>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 text-sm">{error}</p>
        </div>
      )}

      {/* FORM */}
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8 border border-slate-200">
        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <label className="block text-sm font-semibold mb-2">Age Group</label>
            <select
              value={formData.age_group}
              onChange={(e) => updateFormData('age_group', e.target.value)}
              className="w-full px-4 py-3 border rounded-lg"
            >
              <option value="13-15">13-15 years</option>
              <option value="16-18">16-18 years</option>
              <option value="19">19+ years</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Gender</label>
            <select
              value={formData.gender}
              onChange={(e) => updateFormData('gender', e.target.value)}
              className="w-full px-4 py-3 border rounded-lg"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Daily Screen Time</label>
            <select
              value={formData.screen_time}
              onChange={(e) => updateFormData('screen_time', e.target.value)}
              className="w-full px-4 py-3 border rounded-lg"
            >
              <option value="<2 hrs">Less than 2 hours</option>
              <option value="2-5 hrs">2-5 hours</option>
              <option value=">5 hrs">More than 5 hours</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Primary Platform</label>
            <select
              value={formData.platform}
              onChange={(e) => updateFormData('platform', e.target.value)}
              className="w-full px-4 py-3 border rounded-lg"
            >
              <option value="YouTube">YouTube</option>
              <option value="Instagram">Instagram</option>
              <option value="TV">TV</option>
              <option value="Multiple">Multiple Platforms</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Ad Frequency</label>
            <select
              value={formData.ad_frequency}
              onChange={(e) => updateFormData('ad_frequency', e.target.value)}
              className="w-full px-4 py-3 border rounded-lg"
            >
              <option value="Rare">Rare</option>
              <option value="Sometimes">Sometimes</option>
              <option value="Often">Often</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Ad Type</label>
            <select
              value={formData.ad_type}
              onChange={(e) => updateFormData('ad_type', e.target.value)}
              className="w-full px-4 py-3 border rounded-lg"
            >
              <option value="Fast Food">Fast Food</option>
              <option value="Sugary Drinks">Sugary Drinks</option>
              <option value="Snacks">Snacks</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold mb-2">Ad Persuasiveness</label>
            <select
              value={formData.ad_persuasiveness}
              onChange={(e) => updateFormData('ad_persuasiveness', e.target.value)}
              className="w-full px-4 py-3 border rounded-lg"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold flex items-center gap-2"
          >
            {loading && <Loader2 className="h-5 w-5 animate-spin" />}
            {loading ? 'Analyzing...' : 'Get Prediction'}
          </button>
        </div>
      </form>

      {/* RESULT SECTION */}
      {result && (
        <div className="mt-10 bg-white p-8 rounded-xl shadow-lg border">
          <h2 className="text-2xl font-bold mb-4">
            Prediction: {result.prediction}
          </h2>

          <p className="mb-6 text-lg">
            Confidence: {(result.confidence * 100).toFixed(2)}%
          </p>

          {result.shap_plot && (
            <div>
              <h3 className="text-lg font-semibold mb-3">
                Feature Impact (SHAP Waterfall)
              </h3>
              <img
                src={`data:image/png;base64,${result.shap_plot}`}
                alt="SHAP Plot"
                className="w-full"
              />
            </div>
          )}
        </div>
      )}

    </div>
  );
}