import React, { useState } from 'react';
import foto1 from '../assets/foto1.jpeg';

export default function Hero() {
  const [lightbox, setLightbox] = useState(false);

  return (
    <>
      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(0,0,0,0.88)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            cursor: 'zoom-out',
            animation: 'fadeIn 0.2s ease',
          }}
        >
          <img
            src={foto1}
            alt="Tim PT Sentosa Digital Marketing - Kantor Pekanbaru"
            style={{
              maxWidth: '90vw',
              maxHeight: '90vh',
              objectFit: 'contain',
              borderRadius: '10px',
              boxShadow: '0 32px 80px rgba(0,0,0,0.7)',
            }}
          />
          <button
            onClick={() => setLightbox(false)}
            style={{
              position: 'fixed',
              top: '20px',
              right: '24px',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              color: '#ffffff',
              fontSize: '20px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>
      )}

      <section
        style={{
          paddingTop: '100px',
          paddingBottom: '80px',
          backgroundColor: '#0A2947',
          borderBottom: '1px solid rgba(211,212,192,0.1)',
        }}
      >
        <div className="container-tight">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '60px',
              alignItems: 'center',
            }}
            className="hero-grid"
          >
            {/* Left: Text */}
            <div>
              {/* Label */}
              <div style={{ marginBottom: '20px' }}>
                <span className="label-blue">PT Sentosa Digital Marketing</span>
              </div>

              {/* Main Headline */}
              <h1
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 2.6rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  color: '#ffffff',
                  lineHeight: 1.15,
                  margin: '0 0 20px',
                }}
              >
                Solusi Digital Marketing Profesional untuk Bisnis Anda
              </h1>

              {/* Subline */}
              <p
                style={{
                  fontSize: '15px',
                  fontWeight: 400,
                  color: '#8E9BAE',
                  lineHeight: 1.65,
                  marginBottom: '36px',
                  maxWidth: '480px',
                }}
              >
                Kami membantu bisnis Anda tumbuh secara digital — mulai dari pembuatan landing page, pengelolaan website, hingga strategi pemasaran digital yang terukur.
              </p>

              {/* CTA Row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '48px' }}>
                <a
                  href="https://wa.me/6281377994525?text=Halo%20Pak%20Indra%2C%20saya%20ingin%20konsultasi%20tentang%20layanan%20Sentosa%20Digital%20Marketing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Hubungi via WhatsApp
                </a>
                <a href="#layanan" className="btn-secondary">
                  Lihat Layanan Kami
                </a>
              </div>

              {/* Info Points */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '20px',
                  paddingTop: '24px',
                  borderTop: '1px solid rgba(211,212,192,0.1)',
                }}
              >
                {[
                  'Jasa Pembuatan Landing Page',
                  'Jasa Pengelolaan Website',
                  'Magang Online / Hybrid / Offline',
                  'Tim Digital Marketing Profesional',
                ].map((item) => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div
                      style={{
                        width: '5px',
                        height: '5px',
                        borderRadius: '50%',
                        backgroundColor: '#2196F3',
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ fontSize: '12.5px', fontWeight: 500, color: '#8E9BAE' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Photo */}
            <div style={{ position: 'relative' }}>
              <div
                onClick={() => setLightbox(true)}
                style={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  border: '1px solid rgba(211,212,192,0.15)',
                  boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
                  cursor: 'zoom-in',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.015)';
                  e.currentTarget.style.boxShadow = '0 32px 72px rgba(0,0,0,0.65)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 24px 60px rgba(0,0,0,0.5)';
                }}
              >
                <img
                  src={foto1}
                  alt="Tim PT Sentosa Digital Marketing - Kantor Pekanbaru"
                  style={{
                    width: '100%',
                    height: '380px',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                {/* Hover hint */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    backgroundColor: 'rgba(0,0,0,0.55)',
                    color: '#ffffff',
                    fontSize: '11px',
                    fontWeight: 600,
                    padding: '5px 10px',
                    borderRadius: '4px',
                    letterSpacing: '0.04em',
                  }}
                >
                  Klik untuk perbesar
                </div>
              </div>

              {/* Location Badge */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '-16px',
                  left: '20px',
                  backgroundColor: '#0E3257',
                  border: '1px solid rgba(211,212,192,0.15)',
                  borderRadius: '8px',
                  padding: '12px 20px',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                }}
              >
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#ffffff' }}>Pekanbaru, Riau</div>
                <div style={{ fontSize: '11px', color: '#8E9BAE' }}>Jl. Jend. Sudirman No.7f, Simpang Tiga</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
    </>
  );
}
