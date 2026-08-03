import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const links = [
    { label: 'Layanan', href: '#layanan' },
    { label: 'Tentang Kami', href: '#tentang' },
    { label: 'Hubungi Kami', href: '#konsultasi' },
  ];

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: isScrolled ? 'rgba(10, 41, 71, 0.97)' : 'transparent',
        borderBottom: isScrolled ? '1px solid rgba(211, 212, 192, 0.1)' : '1px solid transparent',
        transition: 'background-color 0.25s ease, border-color 0.25s ease',
      }}
    >
      <div
        style={{
          maxWidth: '1100px',
          marginInline: 'auto',
          paddingInline: '1.5rem',
          height: '56px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              backgroundColor: '#F3E4C9',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ fontWeight: 800, fontSize: '14px', color: '#0A2947', letterSpacing: '-0.04em' }}>S</span>
          </div>
          <div>
            <span style={{ fontWeight: 700, fontSize: '13px', color: '#ffffff', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              Sentosa
            </span>
            <span style={{ fontWeight: 400, fontSize: '13px', color: '#8E9BAE', letterSpacing: '0.02em', marginLeft: '4px' }}>
              Digital Marketing
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '28px' }} className="hidden md:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              style={{
                fontSize: '13px',
                fontWeight: 500,
                color: '#B8BAA3',
                textDecoration: 'none',
                letterSpacing: '-0.005em',
                transition: 'color 0.15s ease',
              }}
              onMouseEnter={(e) => (e.target.style.color = '#ffffff')}
              onMouseLeave={(e) => (e.target.style.color = '#B8BAA3')}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a href="#konsultasi" className="btn-primary" style={{ fontSize: '12.5px' }}>
            Konsultasi Gratis
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            background: 'none',
            border: '1px solid rgba(211,212,192,0.2)',
            borderRadius: '4px',
            padding: '6px 10px',
            color: '#D3D4C0',
            fontSize: '12px',
            cursor: 'pointer',
            fontFamily: 'inherit',
            fontWeight: 600,
            letterSpacing: '0.04em',
          }}
        >
          {mobileOpen ? 'TUTUP' : 'MENU'}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          style={{
            backgroundColor: '#060E18',
            borderTop: '1px solid rgba(211,212,192,0.1)',
            padding: '1rem 1.5rem 1.25rem',
          }}
        >
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              style={{
                display: 'block',
                padding: '10px 0',
                fontSize: '13px',
                fontWeight: 500,
                color: '#B8BAA3',
                textDecoration: 'none',
                borderBottom: '1px solid rgba(211,212,192,0.07)',
              }}
            >
              {l.label}
            </a>
          ))}
          <div style={{ marginTop: '1rem' }}>
            <a href="#konsultasi" className="btn-primary" onClick={() => setMobileOpen(false)}>
              Konsultasi Gratis
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
