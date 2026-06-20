import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import App from './App.jsx';
import AdminProspection from './pages/AdminProspection.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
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
          <Route path="/sobre" element={<About />} />
          <Route path="/planos-de-saude" element={<PlaceholderPage title="PLANOS DE SAÚDE" />} />
          <Route path="/seguros" element={<PlaceholderPage title="SEGUROS" />} />
          <Route path="/consorcios" element={<PlaceholderPage title="CONSÓRCIOS" />} />
          <Route path="/simulador" element={<PlaceholderPage title="Simulador" />} />
          <Route path="/contato" element={<Contact />} />
          <Route path="/politica-privacidade" element={<PrivacyPolicy />} />
          <Route path="/admin/prospeccao" element={<AdminProspection />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
