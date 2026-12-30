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
import Prospeccao from './pages/prospeccao';
import { trackPageView } from './utils/analytics';
import { useLocation, Navigate } from 'react-router-dom';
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

// Rota que manda para fora do site. <Navigate> só resolve caminho interno, e
// /leads é a vitrine dos 1.000 leads de graça, que mora em subdomínio próprio.
const Externo: React.FC<{ para: string }> = ({ para }) => {
  React.useEffect(() => {
    window.location.replace(para);
  }, [para]);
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
        <Route path="/prospeccao" element={
          <>
            <RouteChangeTracker />
            <Prospeccao />
          </>
        } />
        {/* /leads e /canais-abertos existiam só na cabeça de quem divulgou.
            Medido em 30/12/2026: os dois devolviam HTTP 200 com tela BRANCA,
            porque o nginx serve o index.html para qualquer caminho e o React
            Router, sem rota casada nem curinga, renderizava nada. 200 em branco
            é pior que 404: não aparece em monitor de erro e o visitante acha que
            o site quebrou. */}
        <Route path="/leads" element={<Externo para="https://leads.piloto.life/" />} />
        <Route path="/canais-abertos" element={<Navigate to="/prospeccao" replace />} />
        {/* Curinga: caminho desconhecido volta para a home em vez de pintar a
            tela de branco. Rota nova entra ACIMA desta linha. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;