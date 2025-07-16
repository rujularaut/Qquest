import React from 'react';
import { Routes, Route } from 'react-router-dom';
import App from './App';
import WavePacketPage from './pages/WavePacketPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/wave-packet" element={<WavePacketPage />} />
    </Routes>
  );
};

export default AppRoutes;
