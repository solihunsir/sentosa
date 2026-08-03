import React from 'react';

const testimonials = [
  {
    index: '01',
    quote:
      'Sebelum bekerja sama dengan PT Sentosa, ROAS kami selalu tertahan di angka 2×. Tim mereka mampu membedah struktur funnel iklan secara sistematis dan menaikkan omset bulanan hingga 5.5× dalam kurun waktu kurang dari empat bulan.',
    author: 'Hendri Wijaya',
    role: 'Chief Marketing Officer',
    company: 'Apparel & Lifestyle Enterprise',
    duration: 'Klien aktif sejak 2024',
  },
  {
    index: '02',
    quote:
      'Transparansi adalah alasan utama kami bertahan lebih dari dua tahun bersama PT Sentosa. Tidak ada markup biaya media, tidak ada laporan yang dimanipulasi. Dashboard kami dapat diakses kapan saja, dan laporan strategi mingguan selalu substantif.',
    author: 'Dr. Sarah Amalia',
    role: 'Founder & Brand Director',
    company: 'D2C Skincare Group',
    duration: 'Klien aktif sejak 2023',
  },
  {
    index: '03',
    quote:
      'Kualitas leads B2B yang masuk sekarang sangat berbeda — mereka adalah pengambil keputusan, bukan manajer junior. Conversion rate tim sales kami meningkat empat kali lipat dalam delapan bulan pertama.',
    author: 'Bambang Kusuma',
    role: 'Commercial Vice President',
    company: 'Logistics & Supply Chain Corp',
    duration: 'Klien aktif sejak 2024',
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimoni"
      style={{
        backgroundColor: '#0A2947',
        borderBottom: '1px solid rgba(211,212,192,0.1)',
        paddingBlock: '80px',
      }}
    >
      <div className="container-tight">
        {/* Header */}
        <div style={{ marginBottom: '48px' }}>
          <span className="section-label">Testimoni</span>
          <h2
            style={{
              fontSize: 'clamp(1.4rem, 3vw, 2rem)',
              fontWeight: 700,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            Perspektif Klien Aktif
          </h2>
        </div>

        {/* Testimonial List */}
        <div
          style={{
            border: '1px solid rgba(211,212,192,0.1)',
            borderRadius: '6px',
            overflow: 'hidden',
          }}
        >
          {testimonials.map((t, i) => (
            <div
              key={t.index}
              style={{
                display: 'grid',
                gridTemplateColumns: '60px 1fr auto',
                gap: '0',
                padding: '36px',
                backgroundColor: i % 2 === 0 ? '#0E3257' : '#060E18',
                borderBottom:
                  i < testimonials.length - 1 ? '1px solid rgba(211,212,192,0.08)' : 'none',
              }}
            >
              {/* Index */}
              <span
                style={{
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: '#2196F3',
                  letterSpacing: '0.06em',
                  paddingTop: '4px',
                  flexShrink: 0,
                }}
              >
                {t.index}
              </span>

              {/* Content */}
              <div style={{ paddingRight: '48px' }}>
                {/* Stars — purely text-based, no icon library */}
                <div
                  style={{
                    fontSize: '12px',
                    color: '#F3E4C9',
                    letterSpacing: '3px',
                    marginBottom: '14px',
                    userSelect: 'none',
                  }}
                >
                  ★★★★★
                </div>

                <blockquote
                  style={{
                    margin: 0,
                    fontSize: '14px',
                    fontWeight: 400,
                    color: '#B8BAA3',
                    lineHeight: 1.7,
                    fontStyle: 'normal',
                    marginBottom: '24px',
                  }}
                >
                  "{t.quote}"
                </blockquote>

                {/* Author */}
                <div>
                  <div
                    style={{
                      fontSize: '13px',
                      fontWeight: 700,
                      color: '#ffffff',
                      letterSpacing: '-0.01em',
                      marginBottom: '2px',
                    }}
                  >
                    {t.author}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6B7D90', fontWeight: 400 }}>
                    {t.role} · {t.company}
                  </div>
                </div>
              </div>

              {/* Duration Badge */}
              <div style={{ flexShrink: 0, paddingTop: '4px' }}>
                <span
                  style={{
                    display: 'inline-block',
                    fontSize: '11px',
                    fontWeight: 600,
                    color: '#4A5E72',
                    letterSpacing: '0.04em',
                    border: '1px solid rgba(211,212,192,0.12)',
                    borderRadius: '3px',
                    padding: '4px 10px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {t.duration}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
