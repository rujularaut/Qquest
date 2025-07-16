import React from 'react';
import './Features.css';
import { useNavigate } from 'react-router-dom';

const features = [
  'Wave Packet Evolution',
  'Wave to Quantized Transition',
  'Blackbody Radiation',
  'Electron Wave Interference',
  'Charge Density',
  'Double Slit Experiment'
];

const Features = () => {
  const navigate = useNavigate();

  const handleFeatureClick = (feature) => {
    if (feature === 'Wave Packet Evolution') {
      navigate('/wave-packet');
    } else if (feature === 'Wave to Quantized Transition') {
      navigate('/wave-quantization');
    } else if (feature === 'Electron Wave Interference') {
      navigate('/electron-interference');
    }
    else if (feature === 'Charge Density') {
    navigate('/charge-density'); 
  }
    // Add more routes as needed
  };

  return (
    <div className="features-container">
      <h2 className="features-heading">Explore the Realms</h2>
      <div className="orb-grid">
        {features.map((feature, index) => (
          <div
            key={index}
            className="orb"
            onClick={() => handleFeatureClick(feature)}
          >
            <span className="feature-name">{feature}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
