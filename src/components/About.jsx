import React, { useState } from 'react';
import foto1 from '../assets/foto1.jpeg';

export default function About() {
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
            alt="Suasana kantor PT Sentosa Digital Marketing Pekanbaru"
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
        id="tentang"
        style={{
          backgroundColor: '#060E18',
          borderBottom: '1px solid rgba(211,212,192,0.1)',
          paddingBlock: '80px',
        }}
      >
        <div className="container-tight">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '64px',
              alignItems: 'center',
            }}
            className="hero-grid"
          >
            {/* Left: Photo */}
            <div style={{ position: 'relative' }}>
              <div
                onClick={() => setLightbox(true)}
                style={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  border: '1px solid rgba(211,212,192,0.15)',
                  boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                  cursor: 'zoom-in',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                  position: 'relative',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.015)';
                  e.currentTarget.style.boxShadow = '0 32px 72px rgba(0,0,0,0.65)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.5)';
                }}
              >
                <img
                  src={foto1}
                  alt="Suasana kantor PT Sentosa Digital Marketing Pekanbaru"
                  style={{
                    width: '100%',
                    height: '360px',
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

              {/* Jam Kerja Badge */}
              <div
                style={{
                  position: 'absolute',
                  top: '-16px',
                  right: '20px',
                  backgroundColor: '#0E3257',
                  border: '1px solid rgba(33,150,243,0.3)',
                  borderRadius: '8px',
                  padding: '10px 16px',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                }}
              >
                <div style={{ fontSize: '11px', color: '#64B5F6', fontWeight: 600, marginBottom: '2px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Jam Kerja</div>
                <div style={{ fontSize: '13px', color: '#ffffff', fontWeight: 700 }}>Senin — Jumat</div>
                <div style={{ fontSize: '12px', color: '#8E9BAE' }}>09.00 – 17.00 WIB</div>
              </div>
            </div>

            {/* Right: Content */}
            <div>
              <span className="section-label">Tentang Kami</span>
              <h2
                style={{
                  fontSize: 'clamp(1.4rem, 3vw, 2rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  color: '#ffffff',
                  margin: '0 0 20px',
                  lineHeight: 1.2,
                }}
              >
                PT Sentosa Digital Marketing
              </h2>
              <p style={{ fontSize: '14px', color: '#8E9BAE', lineHeight: 1.7, marginBottom: '28px' }}>
                Kami adalah perusahaan digital marketing berbasis di Pekanbaru, Riau yang berfokus pada pembuatan landing page, pengelolaan website, dan strategi pemasaran digital bagi perusahaan. Kami juga aktif sebagai tempat PKL/magang untuk siswa SMK dari berbagai jurusan.
              </p>

              {/* Info Cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                {[
                  { label: 'Alamat', value: 'Jl. Jend. Sudirman No.7f, Simpang Tiga, Bukit Raya, Pekanbaru, Riau 28288' },
                  { label: 'Telepon / WhatsApp', value: '+62 813-7799-4525 (Bapak Indra)' },
                  { label: 'Email', value: 'SantosaDigitalMarketing@gmail.com' },
                  { label: 'Website', value: 'https://SantosaDigitalMarketing.Com' },
                ].map((info) => (
                  <div
                    key={info.label}
                    style={{
                      display: 'flex',
                      gap: '14px',
                      alignItems: 'flex-start',
                      backgroundColor: '#0E3257',
                      border: '1px solid rgba(211,212,192,0.08)',
                      borderRadius: '8px',
                      padding: '14px 16px',
                    }}
                  >
                    <div
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        backgroundColor: '#2196F3',
                        flexShrink: 0,
                        marginTop: '5px',
                      }}
                    />
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.06em', color: '#4A5E72', textTransform: 'uppercase', marginBottom: '3px' }}>{info.label}</div>
                      <div style={{ fontSize: '13px', color: '#B8BAA3', lineHeight: 1.4 }}>{info.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="https://wa.me/6281377994525"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Hubungi Sekarang
              </a>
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
