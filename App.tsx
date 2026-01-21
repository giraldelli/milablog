import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Approach from './pages/Approach';
import Work from './pages/Work';
import Blog from './pages/Blog';
import ScrollToTop from './components/ScrollToTop';

// Helper component to scroll to top on route change
const ScrollToTopHelper: React.FC = () => {
    return <ScrollToTop />;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTopHelper />
      <div className="bg-brand-cream text-brand-brown font-sans min-h-screen relative overflow-x-hidden selection:bg-brand-orange selection:text-white">
        {/* Paper Texture Overlay for entire site */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-paper-texture mix-blend-multiply"></div>
        
        <Navigation />
        
        <main className="fade-enter-active">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<About />} />
            <Route path="/abordagem" element={<Approach />} />
            <Route path="/trabalho" element={<Work />} />
            <Route path="/blog" element={<Blog />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
};

export default App;