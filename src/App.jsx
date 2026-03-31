import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Layout from './components/Layout';
import HeroScene from './components/HeroScene';
import NutritionAnalyzer from './components/NutritionAnalyzer';
import Features from './components/Features';
import Search from './components/Search';
import Foods from './components/Foods';
import LoadingScreen from './components/LoadingScreen';
import { useState, useEffect } from 'react';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID || ""}>
      <Router>
        <AnimatePresence mode="wait">
          {loading ? (
            <LoadingScreen key="loading" />
          ) : (
            <Layout>
              <Routes>
                <Route path="/" element={
                  <main>
                    <HeroScene />
                    <div id="analyzer" className="relative z-10 px-4 -mt-20 md:-mt-40 mb-20 max-w-7xl mx-auto">
                       <NutritionAnalyzer />
                    </div>
                    <div id="features" className="relative z-10 px-4 mb-20 max-w-7xl mx-auto">
                       <Features />
                    </div>
                    <div id="tracker" className="relative z-10 px-4 pb-20 max-w-7xl mx-auto">
                       <Foods />
                    </div>
                  </main>
                } />
                <Route path="/search" element={<Search />} />
              </Routes>
            </Layout>
          )}
        </AnimatePresence>
      </Router>
    </GoogleOAuthProvider>
  );
}

export default App;
