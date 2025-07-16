import React, { useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Line, Text } from '@react-three/drei';
import * as THREE from 'three';

export default function WaveQuantizationPage() {
  const [energyPercent, setEnergyPercent] = useState(0); // 0% to 100%

  const MIN_ENERGY = 1;
  const MAX_ENERGY = 5;

  const energy = useMemo(() => {
    return MIN_ENERGY + (energyPercent / 100) * (MAX_ENERGY - MIN_ENERGY);
  }, [energyPercent]);

  const wavePoints = useMemo(() => {
    const arr = [];
    const segments = 400;
    const amplitude = 1;
    const frequency = energy * 5;

    for (let i = 0; i <= segments; i++) {
      const x = (i / segments) * 10 - 5;

      let y;
      if (energy < 2) {
        y = amplitude * Math.sin(frequency * x);
      } else {
        y = amplitude * Math.sign(Math.sin(frequency * x)) * Math.abs(Math.sin(frequency * x));
      }

      arr.push(new THREE.Vector3(x, y, 0));
    }

    return arr;
  }, [energy]);

  const quantizedBars = useMemo(() => {
    const barCount = 40;
    const spacing = 10 / barCount;
    const bars = [];

    for (let i = 0; i < barCount; i++) {
      const x = -5 + i * spacing + spacing / 2;
      bars.push(
        <Line
          key={i}
          points={[
            [x, 0, 0],
            [x, 2, 0]
          ]}
          color="cyan"
          lineWidth={2}
        />
      );
    }

    return bars;
  }, []);

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000' }}>
      <Canvas camera={{ position: [0, 0, 15], fov: 50 }}>
        {energy < 5 ? (
          <Line points={wavePoints} color="cyan" lineWidth={2} />
        ) : (
          quantizedBars
        )}

        {/* Top Energy Label */}
        <Text position={[0, 4, 0]} fontSize={0.7} color="white">
          Energy: {energyPercent === 100 ? '∞' : `${energyPercent}% (n=${Math.round(energy)})`}
        </Text>

        {/* Equation Label at bottom */}
        {energy >= 5 && (
          <Text position={[0, -3.5, 0]} fontSize={0.5} color="white">
            Wave → Quantized: nλ / 2 = L
          </Text>
        )}
      </Canvas>

      {/* Slider UI */}
      <div style={{
        position: 'absolute',
        bottom: 30,
        width: '100%',
        textAlign: 'center',
        color: 'white',
      }}>
        <label>
          Energy Level: {energyPercent === 100 ? '∞' : `${energyPercent}%`}
        </label>
        <br />
        <input
          type="range"
          min="0"
          max="100"
          step="1"
          value={energyPercent}
          onChange={(e) => setEnergyPercent(Number(e.target.value))}
          style={{ width: '60%' }}
        />

        {/* Range Label Below */}
        <div style={{
          width: '60%',
          margin: '6px auto 0',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.85rem',
          color: '#aaa',
          fontFamily: 'monospace',
        }}>
          <span>Ground State</span>
          <span>∞ (Quantized)</span>
        </div>
      </div>
    </div>
  );
}
