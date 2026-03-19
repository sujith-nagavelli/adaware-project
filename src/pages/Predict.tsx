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

  const updateFormData = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('http://localhost:5000/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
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
      setError(err instanceof Error ? err.message : 'Error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">

      {/* TITLE */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-slate-800">
          Concern Level Assessment
        </h1>
        <p className="text-slate-500 mt-2">
          Explainable AI prediction of adolescent exposure impact
        </p>
      </div>

      {/* ERROR */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded mb-6">
          {error}
        </div>
      )}

      {/* FORM */}
      <form onSubmit={handleSubmit} className="bg-white shadow-xl rounded-2xl p-8 border">

        <div className="grid md:grid-cols-2 gap-6">

          {/* AGE */}
          <div>
            <label className="font-semibold text-sm mb-1 block">
              Age Group
            </label>
            <select
              value={formData.age_group}
              onChange={(e) => updateFormData('age_group', e.target.value)}
              className="w-full border px-4 py-3 rounded-lg"
            >
              <option value="13-15">13-15 years</option>
              <option value="16-18">16-18 years</option>
              <option value="19">19+ years</option>
            </select>
          </div>

          {/* GENDER */}
          <div>
            <label className="font-semibold text-sm mb-1 block">
              Gender
            </label>
            <select
              value={formData.gender}
              onChange={(e) => updateFormData('gender', e.target.value)}
              className="w-full border px-4 py-3 rounded-lg"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          {/* SCREEN TIME */}
          <div>
            <label className="font-semibold text-sm mb-1 block">
              Daily Screen Time
            </label>
            <select
              value={formData.screen_time}
              onChange={(e) => updateFormData('screen_time', e.target.value)}
              className="w-full border px-4 py-3 rounded-lg"
            >
              <option value="<2 hrs">Less than 2 hours</option>
              <option value="2-5 hrs">2-5 hours</option>
              <option value=">5 hrs">More than 5 hours</option>
            </select>
          </div>

          {/* PLATFORM */}
          <div>
            <label className="font-semibold text-sm mb-1 block">
              Primary Platform
            </label>
            <select
              value={formData.platform}
              onChange={(e) => updateFormData('platform', e.target.value)}
              className="w-full border px-4 py-3 rounded-lg"
            >
              <option value="YouTube">YouTube</option>
              <option value="Instagram">Instagram</option>
              <option value="TV">TV</option>
              <option value="Multiple">Multiple</option>
            </select>
          </div>

          {/* AD FREQUENCY */}
          <div>
            <label className="font-semibold text-sm mb-1 block">
              Advertisement Frequency
            </label>
            <select
              value={formData.ad_frequency}
              onChange={(e) => updateFormData('ad_frequency', e.target.value)}
              className="w-full border px-4 py-3 rounded-lg"
            >
              <option value="Rare">Rare</option>
              <option value="Sometimes">Sometimes</option>
              <option value="Often">Often</option>
            </select>
          </div>

          {/* AD TYPE */}
          <div>
            <label className="font-semibold text-sm mb-1 block">
              Advertisement Type
            </label>
            <select
              value={formData.ad_type}
              onChange={(e) => updateFormData('ad_type', e.target.value)}
              className="w-full border px-4 py-3 rounded-lg"
            >
              <option value="Fast Food">Fast Food</option>
              <option value="Sugary Drinks">Sugary Drinks</option>
              <option value="Snacks">Snacks</option>
            </select>
          </div>

          {/* PERSUASIVENESS */}
          <div className="md:col-span-2">
            <label className="font-semibold text-sm mb-1 block">
              Advertisement Persuasiveness
            </label>
            <select
              value={formData.ad_persuasiveness}
              onChange={(e) =>
                updateFormData('ad_persuasiveness', e.target.value)
              }
              className="w-full border px-4 py-3 rounded-lg"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

        </div>

        {/* BUTTON */}
        <div className="text-center mt-8">
          <button
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl text-lg font-semibold flex items-center gap-2 mx-auto"
          >
            {loading && <Loader2 className="animate-spin h-5 w-5" />}
            {loading ? "Analyzing..." : "Get Prediction"}
          </button>
        </div>

      </form>

      {/* RESULT */}
      {result && (
        <div className="bg-white shadow-xl rounded-2xl p-8 mt-10 border">

          <h2 className="text-3xl font-bold mb-4">
            Prediction: {result.prediction}
          </h2>

          <p className="text-lg">
            Random Forest Confidence:
            <span className="font-bold ml-2 text-blue-600">
              {(result.rf_confidence * 100).toFixed(2)}%
            </span>
          </p>

          <p className="text-lg mb-6">
            Logistic Regression Confidence:
            <span className="font-bold ml-2 text-green-600">
              {(result.lr_confidence * 100).toFixed(2)}%
            </span>
          </p>

          {result.shap_plot && (
            <img
              src={`data:image/png;base64,${result.shap_plot}`}
              className="w-full rounded-xl border"
            />
          )}

        </div>
      )}

    </div>
  );
}