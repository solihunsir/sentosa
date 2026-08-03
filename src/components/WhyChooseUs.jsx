import React from 'react';

const pillars = [
  {
    no: '01',
    title: 'Transparansi Penuh Tanpa Markup',
    desc: 'Anda memiliki akses langsung ke akun iklan dan tidak ada biaya media yang dimarkup. Angka yang Anda lihat adalah angka yang sebenarnya.',
  },
  {
    no: '02',
    title: 'Pengambilan Keputusan Berbasis Data',
    desc: 'Setiap keputusan optimasi didukung oleh data atribusi, hasil pengujian A/B, dan analisis pola konversi — bukan asumsi atau intuisi.',
  },
  {
    no: '03',
    title: 'Tim Senior Tanpa Outsourcing',
    desc: 'Proyek Anda ditangani langsung oleh spesialis berpengalaman di atas 5 tahun. Tidak ada rantai delegasi ke freelancer atau tim junior.',
  },
  {
    no: '04',
    title: 'Kontrak Berbasis Performa',
    desc: 'Kami tidak mengikat Anda pada kontrak jangka panjang yang opaque. Hubungan kerja sama dipertahankan karena hasil yang terukur.',
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="keunggulan"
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
            gap: '80px',
            alignItems: 'flex-start',
          }}
          className="md:grid-cols-2 grid-cols-1"
        >
          {/* Left Column */}
          <div>
            <span className="section-label">Keunggulan</span>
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
              Standar Kerja yang Mengutamakan Profitabilitas Bisnis, Bukan Angka Vanity
            </h2>

            <p style={{ fontSize: '14px', color: '#8E9BAE', lineHeight: 1.65, marginBottom: '36px' }}>
              Banyak agensi mengukur keberhasilan dari jumlah <em>impressions</em> atau <em>reach</em>. PT Sentosa mengukur keberhasilan dari Return on Ad Spend (ROAS), Customer Acquisition Cost (CAC), dan pertumbuhan pendapatan bersih klien.
            </p>

            {/* Performance Monitor Block */}
            <div className="card-dark" style={{ padding: '24px', borderRadius: '6px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '20px',
                  paddingBottom: '16px',
                  borderBottom: '1px solid rgba(211,212,192,0.08)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div
                    style={{
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      backgroundColor: '#2196F3',
                    }}
                  />
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#6B7D90',
                    }}
                  >
                    Live Monitor — Q3 2026
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: '10px',
                    color: '#4A5E72',
                    letterSpacing: '0.05em',
                  }}
                >
                  Sentosa OS v4.2
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[
                  { label: 'Monthly Conversion Value', value: 'Rp 4.28 M', delta: '+340% YoY' },
                  { label: 'Blended ROAS (Meta + Google)', value: '5.82×', delta: 'Target tercapai' },
                  { label: 'Avg. Customer Acquisition Cost', value: '↓ 62%', delta: 'vs. baseline' },
                ].map((row, i, arr) => (
                  <div
                    key={row.label}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingBottom: i < arr.length - 1 ? '16px' : 0,
                      borderBottom: i < arr.length - 1 ? '1px solid rgba(211,212,192,0.06)' : 'none',
                    }}
                  >
                    <span style={{ fontSize: '12.5px', color: '#6B7D90', fontWeight: 400 }}>{row.label}</span>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.02em' }}>
                        {row.value}
                      </div>
                      <div style={{ fontSize: '11px', color: '#4A5E72', fontWeight: 500 }}>{row.delta}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Pillars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {pillars.map((p, i) => (
              <div
                key={p.no}
                style={{
                  padding: '24px 0',
                  borderBottom: i < pillars.length - 1 ? '1px solid rgba(211,212,192,0.08)' : 'none',
                }}
              >
                <div style={{ display: 'flex', gap: '20px' }}>
                  <span
                    style={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: '11px',
                      fontWeight: 600,
                      color: '#2196F3',
                      flexShrink: 0,
                      paddingTop: '2px',
                      letterSpacing: '0.05em',
                    }}
                  >
                    {p.no}
                  </span>
                  <div>
                    <h3
                      style={{
                        fontSize: '14px',
                        fontWeight: 700,
                        color: '#ffffff',
                        letterSpacing: '-0.015em',
                        marginBottom: '8px',
                        lineHeight: 1.3,
                      }}
                    >
                      {p.title}
                    </h3>
                    <p style={{ fontSize: '13px', color: '#6B7D90', lineHeight: 1.6, margin: 0 }}>
                      {p.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
