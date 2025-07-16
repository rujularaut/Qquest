// src/pages/WavePacketPage.jsx
'use client'
import { useState, useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { Line, Text } from '@react-three/drei'

export default function WavePacketPage() {
  const [n, setN] = useState(1)

  const wavePoints = useMemo(() => {
    const L = 10
    const points = []
    for (let x = -5; x <= 5; x += 0.1) {
      const psi = Math.sqrt(2 / L) * Math.sin((n * Math.PI * (x + L / 2)) / L)
      points.push([x, psi * 3, 0])
    }
    return points
  }, [n])

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#0a0a0a', color: 'white' }}>
      <Canvas camera={{ position: [0, 0, 15], fov: 40 }}>
        {/* Wavefunction */}
        <Line points={wavePoints} color="cyan" lineWidth={2} />

        {/* X-axis */}
        <Line points={[-5, 0, 0, 5, 0, 0]} color="white" lineWidth={1} />

        {/* Quantum number label */}
        <Text position={[0, 4.2, 0]} fontSize={0.8} color="#ffffff">
          {`Quantum Number n = ${n}`}
        </Text>

        {/* Formula below axis */}
        <Text position={[0, -2.8, 0]} fontSize={0.7} color="#00ffff">
          {`${n}λ/2 = L`}
        </Text>
      </Canvas>

      {/* Slider Control */}
      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '300px',
          background: '#111',
          padding: '12px',
          borderRadius: '12px',
        }}
      >
        <label style={{ color: 'white', display: 'block', marginBottom: '8px' }}>
          Quantum Number (n): <strong style={{ color: '#00ffff' }}>{n}</strong>
        </label>
        <input
          type="range"
          min="1"
          max="5"
          value={n}
          onChange={(e) => setN(Number(e.target.value))}
          style={{ width: '100%' }}
        />
      </div>
    </div>
  )
}
