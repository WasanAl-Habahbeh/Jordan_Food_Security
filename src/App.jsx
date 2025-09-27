import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import SplashScreen from './components/SplashScreen';
import Home from './pages/Home';
import Statistics from './pages/Statistics';
import Irrigation from './pages/Irrigation';
import Crops from './pages/Crops';
import VerticalFarming from './pages/VerticalFarming';
import Diseases from './pages/Diseases';
import FeedbackForm from './components/FeedbackForm';
import './App.css';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  return (
    <div className="App">
      <AnimatePresence mode="wait">
        {showSplash ? (
          <SplashScreen key="splash" onComplete={handleSplashComplete} />
        ) : (
          <Router key="main">
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/statistics" element={<Statistics />} />
                <Route path="/irrigation" element={<Irrigation />} />
                <Route path="/crops" element={<Crops />} />
                <Route path="/vertical-farming" element={<VerticalFarming />} />
                <Route path="/diseases" element={<Diseases />} />
                <Route path="/feedback" element={
                  <div className="min-h-screen py-8">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <div className="mb-8 text-center">
                        <h1 className="text-4xl font-bold mb-4">Feedback & Suggestions</h1>
                        <p className="text-xl text-muted-foreground">
                          Share your thoughts on Jordan's food security initiatives
                        </p>
                      </div>
                      <FeedbackForm />
                    </div>
                  </div>
                } />
              </Routes>
            </Layout>
          </Router>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

