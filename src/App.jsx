import './App.css';
import Particles from './components/Particles';
import Features from './components/Features';

function App() {
  return (
    <div style={{ width: '100vw', background: '#0d0810ff', overflowX: 'hidden' }}>
      {/* Welcome Screen */}
      <section
        style={{
          position: 'relative',
          width: '100vw',
          height: '100vh',
          overflow: 'hidden',
        }}
      >
        <Particles
          particleColors={['#ffffff', '#ffffff']}
          particleCount={6000}
          particleSpread={30}
          speed={0.03}
          particleBaseSize={80}
          moveParticlesOnHover={false}
          alphaParticles={false}
          disableRotation={false}
        />

        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            zIndex: 10,
            color: '#ffffffc1',
          }}
        >
          <h1>QQuEST</h1>
          <p>Let’s get entangled in something extraordinary</p>

          <a href="#features" className="explore-button">
  Explore Features ↓
</a>

        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ minHeight: '100vh', width: '100%' }}>
        <Features />
      </section>
    </div>
  );
}

export default App;
