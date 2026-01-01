import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Nav from "./Components/nav/Nav";
import Hero from "./Components/hero/Hero";
import Gallery from "./Components/gallery/Gallery";
import Services from "./Components/services/Services";
import Contact from "./Components/contact/Contact";
import UnikuoDeveloper from './Components/UnikuoDeveloper/UnikuoDeveloper';
import WhatsAppButton from './Components/WhatsAppButton/WhatsAppButton';
import Video from './Components/video/Video';
import './App.css';

function AppContent() {
  const location = useLocation();
  const isVideoPage = location.pathname === '/video' || location.pathname === '/video/';

  useEffect(() => {
    console.log('Current pathname:', location.pathname);
    console.log('Is video page:', isVideoPage);
  }, [location.pathname, isVideoPage]);

  return (
    <div className="App">
      {!isVideoPage && <Nav />}
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Services />
            <Gallery />
            <Contact />
            <UnikuoDeveloper />
            <WhatsAppButton />
          </>
        } />
        <Route path="/galeria" element={<Gallery />} />
        <Route path="/video" element={<Video />} />
        <Route path="/video/" element={<Video />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
