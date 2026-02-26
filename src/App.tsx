import { useState } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Predict from './pages/Predict';
import Results from './pages/Results';
import ModelInsights from './pages/ModelInsights';
import Dashboard from './pages/Dashboard';
import About from './pages/About';
import { PredictionResult } from './types';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [predictionResult, setPredictionResult] = useState<PredictionResult | null>(null);

  const handlePredictionResult = (result: PredictionResult) => {
    setPredictionResult(result);
    setCurrentPage('results');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;

      case 'predict':
        return <Predict onResult={handlePredictionResult} />;

      case 'results':
        // 🔥 SAFETY CHECK
        if (!predictionResult) {
          return (
            <div className="p-10 text-center">
              <h2 className="text-xl font-semibold mb-4">
                No prediction available
              </h2>
              <button
                onClick={() => setCurrentPage('predict')}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg"
              >
                Go to Predict
              </button>
            </div>
          );
        }

        return (
          <Results
            result={predictionResult}
            onNavigate={setCurrentPage}
          />
        );

      case 'insights':
        return <ModelInsights />;

      case 'dashboard':
        return <Dashboard />;

      case 'about':
        return <About />;

      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}

export default App;