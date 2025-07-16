import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ElectronInterferencePage from './pages/ElectronInterferencePage';
import App from './App';
import WavePacketPage from './pages/WavePacketPage';
import WaveQuantizationPage from './pages/WaveQuantizationPage'; // ✅ this must exist!
import ChargeDensityPage from './pages/ChargeDensityPage';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/wave-packet" element={<WavePacketPage />} />
        <Route path="/wave-quantization" element={<WaveQuantizationPage />} />
        <Route path="/electron-interference" element={<ElectronInterferencePage />} />
        <Route path="/charge-density" element={<ChargeDensityPage />} />

      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
