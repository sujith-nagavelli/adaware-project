import { BookOpen, Target, Shield, Zap } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      {/* TITLE */}
      <div className="text-center mb-14">
        <h1 className="text-4xl font-bold text-slate-900 mb-3">
          About AdAware
        </h1>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
          AdAware is an Explainable Artificial Intelligence based behavioural analytics framework
          developed to predict adolescent concern levels regarding exposure to unhealthy food
          advertisements across digital media ecosystems.
        </p>
      </div>

      {/* OBJECTIVE */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-10 border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Target className="h-6 w-6 text-blue-500" />
          Research Motivation & Objective
        </h2>

        <p className="text-slate-700 leading-relaxed mb-4">
          Adolescents today are continuously exposed to persuasive marketing strategies through
          algorithm-driven social media platforms. These targeted advertisements often promote
          high-calorie, low-nutritional food products that can influence dietary perceptions,
          behavioural preferences, and long-term health awareness.
        </p>

        <p className="text-slate-700 leading-relaxed mb-4">
          The primary objective of AdAware is to design a computational decision-support system
          capable of modelling behavioural exposure patterns and predicting the psychological
          concern response of adolescents. The system leverages machine learning techniques to
          transform qualitative media-exposure attributes into quantitative predictive insights.
        </p>

        <p className="text-slate-700 leading-relaxed">
          By integrating explainable AI mechanisms, the framework ensures that predictions are not
          treated as black-box outputs but rather as interpretable analytical outcomes that can
          support evidence-based public health awareness initiatives.
        </p>
      </div>

      {/* ML PIPELINE */}
      <div className="grid md:grid-cols-2 gap-10 mb-10">

        <div className="bg-blue-50 rounded-xl p-7 border border-blue-200">
          <h3 className="text-xl font-bold text-blue-900 mb-3 flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Behavioural Machine Learning Pipeline
          </h3>

          <p className="text-sm text-blue-900 mb-3">
            The predictive engine is constructed using a structured behavioural modelling pipeline
            that converts adolescent advertisement exposure characteristics into machine learning
            compatible feature representations.
          </p>

          <ul className="space-y-2 text-sm text-blue-800">
            <li>• Synthetic behavioural dataset generation reflecting realistic media consumption patterns</li>
            <li>• Seven key exposure features capturing demographic and advertisement interaction attributes</li>
            <li>• Categorical encoding using label transformation for computational processing</li>
            <li>• Stratified data partitioning to maintain class distribution consistency</li>
            <li>• Comparative supervised learning using ensemble and statistical classification models</li>
            <li>• Performance validation using multiple evaluation metrics for robust model assessment</li>
            <li>• Real-time inference logging enabling behavioural trend analytics</li>
          </ul>
        </div>

        {/* XAI */}
        <div className="bg-emerald-50 rounded-xl p-7 border border-emerald-200">
          <h3 className="text-xl font-bold text-emerald-900 mb-3 flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Explainable AI & Interpretability Layer
          </h3>

          <p className="text-sm text-emerald-900 mb-3">
            To enhance trustworthiness and academic transparency, the system incorporates
            post-hoc explainability techniques that reveal how behavioural features influence
            predictive outcomes.
          </p>

          <ul className="space-y-2 text-sm text-emerald-800">
            <li>• SHAP based contribution analysis for ensemble model interpretation</li>
            <li>• Global feature importance ranking to identify dominant advertisement influence factors</li>
            <li>• Local prediction reasoning for individual adolescent exposure scenarios</li>
            <li>• Visual interpretability support for research presentation and policy communication</li>
            <li>• Transparent mapping between behavioural variables and concern prediction output</li>
          </ul>
        </div>

      </div>

      {/* MODEL JUSTIFICATION */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-10 border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-5 flex items-center gap-2">
          <Zap className="h-6 w-6 text-amber-500" />
          Comparative Model Selection Strategy
        </h2>

        <p className="text-slate-700 mb-5">
          The system employs a dual-model analytical approach to strengthen research validity.
          Ensemble learning and statistical linear classification are evaluated simultaneously
          to understand behavioural pattern complexity and predictive stability.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          <div>
            <h3 className="font-semibold text-slate-800 mb-2">Random Forest Ensemble Model</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>• Captures nonlinear psychological exposure relationships</li>
              <li>• Reduces variance through multi-tree ensemble aggregation</li>
              <li>• Automatically estimates feature influence significance</li>
              <li>• Demonstrates higher predictive robustness in behavioural datasets</li>
              <li>• Suitable for complex media interaction modelling</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-800 mb-2">Logistic Regression Statistical Model</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>• Provides probabilistic interpretation of concern likelihood</li>
              <li>• Serves as baseline analytical benchmark for comparative validation</li>
              <li>• Enables linear trend understanding in advertisement exposure patterns</li>
              <li>• Computationally efficient and interpretable for academic reporting</li>
              <li>• Supports reproducible behavioural research experimentation</li>
            </ul>
          </div>

        </div>
      </div>

      {/* ETHICS */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-10 border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">
          Responsible & Ethical AI Considerations
        </h2>

        <p className="text-slate-700 text-sm mb-3">
          The AdAware framework is designed in alignment with responsible AI principles to ensure
          fairness, transparency, and positive societal impact.
        </p>

        <ul className="space-y-2 text-sm text-slate-700">
          <li>• Demographic bias monitoring across adolescent groups</li>
          <li>• Transparent explainability for prediction accountability</li>
          <li>• Secure storage of anonymized behavioural response data</li>
          <li>• Decision-support orientation rather than diagnostic replacement</li>
          <li>• Promotion of digital media literacy and healthy awareness behaviour</li>
        </ul>
      </div>

      {/* FUTURE */}
      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl p-8 text-white mb-10">
        <h2 className="text-2xl font-bold mb-3">Future Research Directions</h2>

        <ul className="space-y-1 text-sm text-blue-50">
          <li>• Integration of deep neural behavioural modelling architectures</li>
          <li>• Real-time social media advertisement sentiment mining</li>
          <li>• Longitudinal adolescent awareness tracking studies</li>
          <li>• Adaptive personalized recommendation engines</li>
          <li>• Deployment as mobile health awareness platform</li>
        </ul>
      </div>

      {/* ARCH */}
      <div className="bg-white rounded-xl shadow-lg p-8 border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">
          High-Level System Architecture
        </h2>

        <div className="bg-slate-50 rounded-lg p-4 border border-slate-300 font-mono text-xs overflow-x-auto">
<pre>{`
User Interface (React)
        ↓
REST API Layer (Flask Backend)
        ↓
Behavioural ML Prediction Engine
        ↓
Explainable AI Interpretation Module
        ↓
Analytics Logging & Research Dashboard
`}
</pre>
        </div>
      </div>

    </div>
  );
}