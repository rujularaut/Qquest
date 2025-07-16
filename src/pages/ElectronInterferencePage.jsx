// src/pages/ElectronInterferencePage.jsx
import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Box } from '@react-three/drei';
import * as THREE from 'three';

function Electron({ startTime, setHits }) {
  const ref = useRef();
  const startPos = useRef(
    new THREE.Vector3(-6, (Math.random() - 0.5) * 2, 0)
  ).current;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() - startTime;
    const speed = 1.5; // adjust for visible pace
    const x = startPos.x + t * speed;

    if (ref.current) {
      if (x >= 6) {
        const hitY = startPos.y + Math.sin(5 * startPos.y) * 0.5;
        setHits(prev => [...prev, hitY]);
        ref.current.visible = false;
      } else {
        ref.current.position.set(x, startPos.y, 0);
      }
    }
  });

  return (
    <Sphere ref={ref} args={[0.05, 8, 8]}>
      <meshBasicMaterial color="cyan" />
    </Sphere>
  );
}

function ScreenDots({ hits }) {
  return hits.map((y, i) => (
    <Sphere key={i} position={[6, y, 0]} args={[0.02, 8, 8]}>
      <meshBasicMaterial color="white" />
    </Sphere>
  ));
}

export default function ElectronInterferencePage() {
  const [electrons, setElectrons] = useState([]);
  const [hits, setHits] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setElectrons(prev => [
        ...prev,
        <Electron key={Date.now() + Math.random()} startTime={performance.now() / 1000} setHits={setHits} />
      ]);
    }, 300);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000' }}>
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
        {/* Electron gun */}
        <Box position={[-6.5, 0, 0]} args={[0.3, 1, 0.3]}>
          <meshBasicMaterial color="purple" />
        </Box>

        {/* Double slits */}
        <Box position={[0, 0.5, 0]} args={[0.1, 0.2, 0.1]}>
          <meshBasicMaterial color="white" />
        </Box>
        <Box position={[0, -0.5, 0]} args={[0.1, 0.2, 0.1]}>
          <meshBasicMaterial color="white" />
        </Box>

        {/* Screen */}
        <Box position={[6, 0, 0]} args={[0.1, 4, 0.3]}>
          <meshBasicMaterial color="#222" />
        </Box>

        {electrons}
        <ScreenDots hits={hits} />
      </Canvas>
    </div>
  );
}
