import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import Nanda from './pages/nanda';
import James from './pages/james';
import Fabricio from './pages/fabricio';
import Luana from './pages/luana';
import Parceiros from './pages/parceiros';
import Bit from './pages/bit';
import Live from './pages/live';
import { trackPageView } from './utils/analytics';
import { useLocation } from 'react-router-dom';
import Seo from './seo/Seo';

// Componente de rastreamento analytics
const RouteChangeTracker: React.FC = () => {
  const location = useLocation();

  React.useEffect(() => {
    // Rastrear pageview quando a localização muda
    trackPageView(location.pathname + location.search);
  }, [location]);

  return null;
};

function App() {
  return (
    <Router>
      <Seo />
      <Routes>
        <Route path="/" element={
          <>
            <RouteChangeTracker />
            <Home />
          </>
        } />
        <Route path="/nanda" element={
          <>
            <RouteChangeTracker />
            <Nanda />
          </>
        } />
        <Route path="/james" element={
          <>
            <RouteChangeTracker />
            <James />
          </>
        } />
        <Route path="/fabricio" element={
          <>
            <RouteChangeTracker />
            <Fabricio />
          </>
        } />
        <Route path="/luana" element={
          <>
            <RouteChangeTracker />
            <Luana />
          </>
        } />
        <Route path="/parceiros" element={
          <>
            <RouteChangeTracker />
            <Parceiros />
          </>
        } />
        <Route path="/bit" element={
          <>
            <RouteChangeTracker />
            <Bit />
          </>
        } />
        <Route path="/live" element={
          <>
            <RouteChangeTracker />
            <Live />
          </>
        } />
      </Routes>
    </Router>
  );
}

export default App;