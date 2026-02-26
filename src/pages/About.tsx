import { BookOpen, Target, Shield, Zap } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">About AdAware</h1>
        <p className="text-lg text-slate-600">
          An Explainable AI-Based Framework for Predicting Adolescent Concern Over Unhealthy Food Advertisements
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center space-x-2">
          <Target className="h-6 w-6 text-blue-500" />
          <span>Project Objective</span>
        </h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          AdAware is a web-based decision-support system designed to assess and predict adolescent awareness
          levels regarding unhealthy food advertising exposure. The system combines machine learning with
          explainable AI principles to provide transparent, understandable predictions that support public
          health initiatives.
        </p>
        <p className="text-slate-700 leading-relaxed">
          This project addresses the growing concern of unhealthy food marketing targeting adolescents,
          leveraging data-driven insights to promote digital literacy and healthy media consumption habits.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
          <h3 className="text-xl font-bold text-blue-900 mb-3 flex items-center space-x-2">
            <BookOpen className="h-5 w-5" />
            <span>ML Pipeline</span>
          </h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li className="flex items-start space-x-2">
              <span className="text-blue-600 font-bold">•</span>
              <span><strong>Data Generation:</strong> Synthetic dataset with 500+ samples using rule-based concern assignment</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-blue-600 font-bold">•</span>
              <span><strong>Feature Engineering:</strong> 7 categorical features (age, gender, screen time, platform, ad frequency, type, persuasiveness)</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-blue-600 font-bold">•</span>
              <span><strong>Encoding:</strong> LabelEncoder for categorical features</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-blue-600 font-bold">•</span>
              <span><strong>Train-Test Split:</strong> 80/20 stratified split</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-blue-600 font-bold">•</span>
              <span><strong>Model Training:</strong> Random Forest (primary) + Logistic Regression (comparison)</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-blue-600 font-bold">•</span>
              <span><strong>Evaluation:</strong> Accuracy, Precision, Recall, F1-Score, Confusion Matrix</span>
            </li>
          </ul>
        </div>

        <div className="bg-emerald-50 rounded-xl p-6 border border-emerald-200">
          <h3 className="text-xl font-bold text-emerald-900 mb-3 flex items-center space-x-2">
            <Shield className="h-5 w-5" />
            <span>Explainable AI</span>
          </h3>
          <ul className="space-y-2 text-sm text-emerald-800">
            <li className="flex items-start space-x-2">
              <span className="text-emerald-600 font-bold">•</span>
              <span><strong>SHAP Integration:</strong> TreeExplainer for Random Forest interpretation</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-emerald-600 font-bold">•</span>
              <span><strong>Force Plots:</strong> Per-prediction visualization of feature contributions</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-emerald-600 font-bold">•</span>
              <span><strong>Feature Importance:</strong> Global importance ranking across all features</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-emerald-600 font-bold">•</span>
              <span><strong>Transparency:</strong> Clear explanation of why each prediction was made</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-emerald-600 font-bold">•</span>
              <span><strong>Local Interpretability:</strong> Individual prediction explanations</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-emerald-600 font-bold">•</span>
              <span><strong>Global Interpretability:</strong> Model-wide feature importance analysis</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center space-x-2">
          <Zap className="h-6 w-6 text-amber-500" />
          <span>Why Random Forest?</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-slate-800 mb-2">Advantages</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>• Handles categorical features naturally without extensive preprocessing</li>
              <li>• Robust to overfitting through ensemble averaging</li>
              <li>• Provides feature importance scores automatically</li>
              <li>• Non-linear relationships capture complex ad-exposure patterns</li>
              <li>• Fast training and prediction times</li>
              <li>• Performs well on imbalanced datasets with class weighting</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 mb-2">Academic Justification</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>• Interpretability: Feature importance aligns with domain knowledge</li>
              <li>• Empirical validation: Outperforms baseline models on this task</li>
              <li>• Fairness: Built-in class weighting enables bias mitigation</li>
              <li>• SHAP compatibility: Seamless integration with explainability framework</li>
              <li>• Reproducibility: Deterministic with fixed random state</li>
              <li>• Scalability: Efficient for deployment in production environments</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Ethical AI Considerations</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-slate-800 mb-2">Fairness & Bias</h3>
            <p className="text-slate-700 text-sm">
              The system includes comprehensive bias analysis across age groups and genders. Model performance
              is evaluated separately for each demographic to ensure equitable predictions. Balanced class weights
              are applied to prevent overfit to majority classes, promoting fairness.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 mb-2">Transparency</h3>
            <p className="text-slate-700 text-sm">
              Every prediction includes SHAP-based explanations showing how input features contributed to the
              outcome. Users can understand exactly why the system made a particular assessment, enabling informed
              decision-making and trust in the AI system.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 mb-2">Privacy</h3>
            <p className="text-slate-700 text-sm">
              No personally identifiable information is collected or stored. Responses are used solely for
              generating predictions and aggregate analytics. Data is stored securely in Supabase with row-level
              security policies.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 mb-2">Accountability</h3>
            <p className="text-slate-700 text-sm">
              The system logs all predictions with metadata for audit trails. Performance metrics are continuously
              monitored. Recommendations are evidence-based and aligned with public health guidelines. The system
              explicitly disclaims medical diagnosis and recommends professional consultation for concerns.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 mb-2">Beneficence</h3>
            <p className="text-slate-700 text-sm">
              The primary goal is to promote adolescent health and media literacy. Personalized recommendations
              provide actionable guidance tailored to individual risk profiles. The system empowers users with
              knowledge about advertising tactics and healthy media consumption.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl p-8 text-white mb-8">
        <h2 className="text-2xl font-bold mb-4">Future Scope</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2">Technical Enhancements</h3>
            <ul className="space-y-1 text-sm text-blue-50">
              <li>• Integration with deep learning models (Neural Networks)</li>
              <li>• Real-time model monitoring and retraining pipelines</li>
              <li>• Multi-language support for global reach</li>
              <li>• Mobile app development (iOS/Android)</li>
              <li>• Advanced SHAP visualizations (waterfall, dependence plots)</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Research Opportunities</h3>
            <ul className="space-y-1 text-sm text-blue-50">
              <li>• Longitudinal studies tracking intervention effectiveness</li>
              <li>• Comparative analysis with other explainability frameworks</li>
              <li>• Community-based validation with adolescent focus groups</li>
              <li>• Integration with school health curricula</li>
              <li>• Collaboration with public health organizations</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8 border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">System Architecture</h2>
        <div className="bg-slate-50 rounded-lg p-4 border border-slate-300 font-mono text-xs overflow-x-auto">
          <pre className="text-slate-700">{`
┌─────────────────────────────────────────────────────────┐
│                     React Frontend                       │
│          (Home, Predict, Results, Dashboard)             │
└─────────────────┬───────────────────────────────────────┘
                  │ HTTP/REST API
┌─────────────────▼───────────────────────────────────────┐
│                  Flask Backend                           │
│              (app.py, API Endpoints)                     │
├─────────────────────────────────────────────────────────┤
│  ┌──────────────────┐      ┌──────────────────────────┐ │
│  │  ML Pipeline     │      │   SHAP Explainability    │ │
│  ├──────────────────┤      ├──────────────────────────┤ │
│  │ • Encoding       │      │ • TreeExplainer          │ │
│  │ • Random Forest  │      │ • Force Plots            │ │
│  │ • Prediction     │      │ • Feature Importance     │ │
│  │ • Logistic Reg   │      │ • Visualization          │ │
│  └──────────────────┘      └──────────────────────────┘ │
└─────────────────┬───────────────────────────────────────┘
                  │ SQL
┌─────────────────▼───────────────────────────────────────┐
│             Supabase Database                            │
│          (Predictions, Analytics)                        │
└─────────────────────────────────────────────────────────┘
          `}</pre>
        </div>
      </div>

      <div className="mt-8 bg-slate-100 rounded-xl p-6 border border-slate-300">
        <h3 className="font-semibold text-slate-900 mb-2">Citation</h3>
        <p className="text-sm text-slate-700 font-mono">
          AdAware: A Web-Based Explainable AI Decision Support System for Public Health and Adolescent Media Awareness (2024)
        </p>
      </div>
    </div>
  );
}
