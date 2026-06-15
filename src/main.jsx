import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import App from './App.jsx';
import AdminProspection from './pages/AdminProspection.jsx';
import Home from './pages/Home.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';
import PlaceholderPage from './pages/PlaceholderPage.jsx';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route index element={<Home />} />
          <Route path="/sobre" element={<PlaceholderPage title="Sobre" />} />
          <Route path="/planos" element={<PlaceholderPage title="Planos" />} />
          <Route path="/simulador" element={<PlaceholderPage title="Simulador" />} />
          <Route path="/contato" element={<PlaceholderPage title="Contato" />} />
          <Route path="/politica-privacidade" element={<PrivacyPolicy />} />
          <Route path="/admin/prospeccao" element={<AdminProspection />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
