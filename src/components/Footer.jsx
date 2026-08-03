import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: '#060E18',
        borderTop: '1px solid rgba(211,212,192,0.1)',
      }}
    >
      {/* Main Footer Body */}
      <div className="container-tight" style={{ paddingBlock: '56px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.8fr 1fr 1fr',
            gap: '48px',
            alignItems: 'flex-start',
          }}
          className="footer-grid"
        >
          {/* Brand Column */}
          <div>
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  backgroundColor: '#F3E4C9',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <span style={{ fontWeight: 800, fontSize: '16px', color: '#0A2947', letterSpacing: '-0.04em' }}>S</span>
              </div>
              <div>
                <span style={{ fontWeight: 700, fontSize: '14px', color: '#ffffff', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  Sentosa
                </span>
                <span style={{ fontWeight: 400, fontSize: '14px', color: '#6B7D90', marginLeft: '4px' }}>
                  Digital Marketing
                </span>
              </div>
            </div>

            <p style={{ fontSize: '13px', color: '#6B7D90', lineHeight: 1.7, marginBottom: '24px', maxWidth: '300px' }}>
              Perusahaan digital marketing profesional di Pekanbaru, Riau. Spesialis pembuatan landing page, pengelolaan website, dan strategi pemasaran digital untuk bisnis Anda.
            </p>

            {/* Office Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div>
                <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4A5E72', marginBottom: '3px' }}>
                  Kantor
                </div>
                <div style={{ fontSize: '12.5px', color: '#6B7D90', lineHeight: 1.6 }}>
                  Jl. Jend. Sudirman No.7f, Simpang Tiga,<br />
                  Bukit Raya, Pekanbaru, Riau 28288
                </div>
              </div>
              <div>
                <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4A5E72', marginBottom: '3px' }}>
                  Jam Kerja
                </div>
                <div style={{ fontSize: '12.5px', color: '#6B7D90' }}>
                  Senin – Jumat, 09.00 – 17.00 WIB
                </div>
              </div>
            </div>
          </div>

          {/* Layanan Column */}
          <div>
            <div
              style={{
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#4A5E72',
                marginBottom: '16px',
              }}
            >
              Layanan
            </div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                ['Pembuatan Landing Page', '#layanan'],
                ['Pengelolaan Website', '#layanan'],
                ['Tim Digital Marketing', '#layanan'],
                ['Program PKL / Magang', '#layanan'],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    style={{
                      fontSize: '13px',
                      color: '#6B7D90',
                      textDecoration: 'none',
                      transition: 'color 0.15s ease',
                    }}
                    onMouseEnter={(e) => (e.target.style.color = '#B8BAA3')}
                    onMouseLeave={(e) => (e.target.style.color = '#6B7D90')}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak Column */}
          <div>
            <div
              style={{
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#4A5E72',
                marginBottom: '16px',
              }}
            >
              Kontak
            </div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                ['+62 813-7799-4525', 'https://wa.me/6281377994525'],
                ['SantosaDigitalMarketing\n@gmail.com', 'mailto:SantosaDigitalMarketing@gmail.com'],
                ['SantosaDigitalMarketing.Com', 'https://SantosaDigitalMarketing.Com'],
                ['Facebook', '#'],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    style={{
                      fontSize: '13px',
                      color: '#6B7D90',
                      textDecoration: 'none',
                      transition: 'color 0.15s ease',
                      whiteSpace: 'pre-line',
                    }}
                    onMouseEnter={(e) => (e.target.style.color = '#B8BAA3')}
                    onMouseLeave={(e) => (e.target.style.color = '#6B7D90')}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: '1px solid rgba(211,212,192,0.07)' }}>
        <div
          className="container-tight"
          style={{
            paddingBlock: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <span style={{ fontSize: '12px', color: '#4A5E72', fontWeight: 400 }}>
            © {currentYear} PT Sentosa Digital Marketing. Hak cipta dilindungi undang-undang.
          </span>
          <span style={{ fontSize: '12px', color: '#4A5E72' }}>
            Pekanbaru, Riau, Indonesia
          </span>
        </div>
      </div>
    </footer>
  );
}
