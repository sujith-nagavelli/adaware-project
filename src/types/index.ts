export interface PredictionInput {
  age_group: string;
  gender: string;
  screen_time: string;
  platform: string;
  ad_frequency: string;
  ad_type: string;
  ad_persuasiveness: string;
}

export interface Recommendation {
  message: string;
  tips: string[];
}

export interface PredictionResult {
  prediction: string;
  confidence: number;
  shap_plot?: string;
  error?: string;
}

export interface ModelMetrics {
  random_forest: {
    accuracy: number;
    precision: number;
    recall: number;
    f1_score: number;
    confusion_matrix: number[][];
    classification_report: any;
  };
  logistic_regression: {
    accuracy: number;
    precision: number;
    recall: number;
    f1_score: number;
    confusion_matrix: number[][];
    classification_report: any;
  };
  bias_analysis: {
    age_group: Record<string, number>;
    gender: Record<string, number>;
  };
  feature_importance: Array<{
    feature: string;
    importance: number;
  }>;
}

export interface AnalyticsData {
  total_predictions: number;
  concern_distribution: Record<string, number>;
  age_distribution: Record<string, number>;
  gender_distribution: Record<string, number>;
  platform_distribution: Record<string, number>;
  recent_predictions: Array<{
    age_group: string;
    gender: string;
    prediction: string;
    confidence: number;
    created_at: string;
  }>;
}