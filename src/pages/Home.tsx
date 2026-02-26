import { Activity, Shield, TrendingUp, Brain } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Predictions',
      description: 'Advanced Random Forest model trained on adolescent media exposure patterns',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Shield,
      title: 'Explainable AI',
      description: 'SHAP-based explanations for transparent and trustworthy predictions',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: TrendingUp,
      title: 'Personalized Insights',
      description: 'Custom health recommendations based on individual risk factors',
      color: 'from-orange-500 to-amber-500',
    },
    {
      icon: Activity,
      title: 'Real-time Analytics',
      description: 'Comprehensive dashboard with bias analysis and model performance metrics',
      color: 'from-violet-500 to-purple-500',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-slate-900 mb-4">
          AdAware
        </h1>
        <p className="text-2xl text-slate-600 mb-2">
          Explainable AI-Based Framework for Predicting
        </p>
        <p className="text-2xl text-slate-600 mb-8">
          Adolescent Concern Over Unhealthy Food Advertisements
        </p>
        <p className="text-lg text-slate-500 max-w-3xl mx-auto mb-8">
          A web-based decision-support system combining machine learning with explainable AI
          to assess and predict adolescent awareness levels regarding unhealthy food advertising exposure.
        </p>
        <button
          onClick={() => onNavigate('predict')}
          className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-xl transition-all transform hover:scale-105"
        >
          Start Assessment
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow border border-slate-200"
            >
              <div className={`bg-gradient-to-br ${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600">{feature.description}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl p-8 text-white">
        <h2 className="text-3xl font-bold mb-4">Why AdAware?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="font-semibold text-lg mb-2">Public Health Impact</h3>
            <p className="text-blue-100">
              Addresses the growing concern of unhealthy food marketing targeting adolescents
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">Evidence-Based</h3>
            <p className="text-blue-100">
              Built on scientifically validated risk factors and ML best practices
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">Ethical AI</h3>
            <p className="text-blue-100">
              Transparent, explainable predictions with built-in bias detection and analysis
            </p>
          </div>
        </div>
      </div>

      <div className="mt-16 bg-white rounded-xl shadow-md p-8 border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 text-blue-600 font-bold">
              1
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Input Data</h3>
            <p className="text-sm text-slate-600">
              Provide demographic and media exposure information
            </p>
          </div>
          <div className="text-center">
            <div className="bg-cyan-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 text-cyan-600 font-bold">
              2
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">AI Analysis</h3>
            <p className="text-sm text-slate-600">
              Random Forest model processes your data
            </p>
          </div>
          <div className="text-center">
            <div className="bg-emerald-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 text-emerald-600 font-bold">
              3
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Get Results</h3>
            <p className="text-sm text-slate-600">
              Receive concern level prediction with SHAP explanation
            </p>
          </div>
          <div className="text-center">
            <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 text-orange-600 font-bold">
              4
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Take Action</h3>
            <p className="text-sm text-slate-600">
              Follow personalized health recommendations
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}