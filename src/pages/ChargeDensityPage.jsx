import React, { useMemo, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function LobedChargeDensityCloud() {
  const numPoints = 25000;

  const { positions, colors } = useMemo(() => {
    const positions = [];
    const colors = [];

    const radius = 2.5;
    const lobeCenters = [-3, 0, 3]; // 3 lobes along the x-axis

    for (let i = 0; i < numPoints; i++) {
      // Choose one of the lobe centers randomly
      const centerX = lobeCenters[Math.floor(Math.random() * lobeCenters.length)];

      // Spherical coordinates
      const r = Math.pow(Math.random(), 0.7) * radius;
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);

      const x0 = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      const x = x0 + centerX;

      // Extra density in center region (blending)
      const centerBias = 0.3;
      const bridgeBoost = Math.exp(-0.5 * (x / 2) ** 2) * centerBias;
      if (Math.random() > (1 - bridgeBoost)) continue;

      // Position
      positions.push(x, y, z);

      // Vibrant color
      const color = new THREE.Color(`hsl(${Math.random() * 360}, 80%, 60%)`);
      colors.push(color.r, color.g, color.b);
    }

    return {
      positions: new Float32Array(positions),
      colors: new Float32Array(colors),
    };
  }, []);

  const ref = useRef();

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        size={0.03}
        transparent
        opacity={0.9}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

export default function ChargeDensityPage() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000' }}>
      <Canvas camera={{ position: [0, 0, 7], fov: 60 }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} />
        <LobedChargeDensityCloud />
        <OrbitControls enableZoom={true} enableRotate={true} autoRotate={false} />
      </Canvas>
    </div>
  );
}
