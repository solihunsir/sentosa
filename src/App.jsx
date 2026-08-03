import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0A2947', color: '#e2e8f0' }}>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
