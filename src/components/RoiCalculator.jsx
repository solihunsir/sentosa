import React, { useState } from 'react';

const industryOptions = [
  { key: 'ecommerce', label: 'Fashion & Retail E-commerce', roas: 5.2 },
  { key: 'beauty', label: 'Beauty & Skincare D2C', roas: 5.8 },
  { key: 'b2b', label: 'B2B Enterprise & Jasa Profesional', roas: 4.5 },
  { key: 'fnb', label: 'F&B Franchise & Multi-Outlet', roas: 6.2 },
];

function formatIDR(n) {
  if (n >= 1_000_000_000) {
    return `Rp ${(n / 1_000_000_000).toFixed(2).replace('.', ',')} M`;
  }
  if (n >= 1_000_000) {
    return `Rp ${(n / 1_000_000).toFixed(0)} juta`;
  }
  return `Rp ${n.toLocaleString('id-ID')}`;
}

export default function RoiCalculator() {
  const [budget, setBudget] = useState(50_000_000);
  const [industryKey, setIndustryKey] = useState('ecommerce');

  const industry = industryOptions.find((o) => o.key === industryKey);
  const revenue = budget * industry.roas;
  const profit = revenue - budget;
  const reach = Math.floor(budget / 45);

  return (
    <section
      id="kalkulator-roi"
      style={{
        backgroundColor: '#060E18',
        borderBottom: '1px solid rgba(211,212,192,0.1)',
        paddingBlock: '80px',
      }}
    >
      <div className="container-tight">
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <span className="section-label">Kalkulator ROI</span>
          <h2
            style={{
              fontSize: 'clamp(1.4rem, 3vw, 2rem)',
              fontWeight: 700,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              margin: 0,
              lineHeight: 1.2,
              maxWidth: '540px',
            }}
          >
            Simulasikan Proyeksi Pendapatan dari Investasi Iklan Digital Anda
          </h2>
        </div>

        <div
          style={{
            border: '1px solid rgba(211,212,192,0.1)',
            borderRadius: '6px',
            overflow: 'hidden',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
          }}
          className="grid-cols-1 md:grid-cols-2"
        >
          {/* Left: Inputs */}
          <div style={{ padding: '36px', backgroundColor: '#0E3257', borderRight: '1px solid rgba(211,212,192,0.1)' }}>
            {/* Industry Selector */}
            <div style={{ marginBottom: '32px' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '11px',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#6B7D90',
                  marginBottom: '12px',
                }}
              >
                Industri
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {industryOptions.map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => setIndustryKey(opt.key)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 14px',
                      backgroundColor: industryKey === opt.key ? '#0A2947' : 'transparent',
                      border: industryKey === opt.key ? '1px solid rgba(33,150,243,0.35)' : '1px solid rgba(211,212,192,0.1)',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                      textAlign: 'left',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <div
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        backgroundColor: industryKey === opt.key ? '#2196F3' : '#4A5E72',
                        flexShrink: 0,
                        transition: 'background-color 0.15s ease',
                      }}
                    />
                    <span
                      style={{
                        fontSize: '13px',
                        fontWeight: 500,
                        color: industryKey === opt.key ? '#ffffff' : '#6B7D90',
                        transition: 'color 0.15s ease',
                      }}
                    >
                      {opt.label}
                    </span>
                    <span
                      style={{
                        marginLeft: 'auto',
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: '11px',
                        color: industryKey === opt.key ? '#64B5F6' : '#4A5E72',
                      }}
                    >
                      {opt.roas}× ROAS
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Budget Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <label
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#6B7D90',
                  }}
                >
                  Anggaran Iklan Bulanan
                </label>
                <span
                  style={{
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: '13px',
                    fontWeight: 700,
                    color: '#F3E4C9',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {formatIDR(budget)}
                </span>
              </div>
              <input
                type="range"
                min={10_000_000}
                max={500_000_000}
                step={5_000_000}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                style={{
                  width: '100%',
                  height: '4px',
                  appearance: 'none',
                  borderRadius: '2px',
                  backgroundColor: '#0A2947',
                  outline: 'none',
                  cursor: 'pointer',
                  accentColor: '#2196F3',
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
                <span style={{ fontSize: '11px', color: '#4A5E72', fontFamily: '"JetBrains Mono", monospace' }}>10 juta</span>
                <span style={{ fontSize: '11px', color: '#4A5E72', fontFamily: '"JetBrains Mono", monospace' }}>500 juta</span>
              </div>
            </div>
          </div>

          {/* Right: Output */}
          <div style={{ padding: '36px', backgroundColor: '#060E18' }}>
            <div
              style={{
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#4A5E72',
                marginBottom: '24px',
              }}
            >
              Proyeksi Hasil Bulanan — {industry.label}
            </div>

            {/* Big Revenue Output */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{ fontSize: '11px', color: '#6B7D90', fontWeight: 500, marginBottom: '6px' }}>
                Estimasi pendapatan kotor
              </div>
              <div
                style={{
                  fontSize: '2.25rem',
                  fontWeight: 700,
                  letterSpacing: '-0.035em',
                  color: '#ffffff',
                  lineHeight: 1,
                }}
              >
                {formatIDR(revenue)}
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0',
                border: '1px solid rgba(211,212,192,0.08)',
                borderRadius: '4px',
                overflow: 'hidden',
                marginBottom: '28px',
              }}
            >
              {[
                { label: 'Target ROAS', value: `${industry.roas}×` },
                { label: 'Estimasi jangkauan', value: `${reach.toLocaleString('id-ID')}` },
                { label: 'Estimasi margin bruto', value: formatIDR(profit) },
                { label: 'Biaya per impression', value: '~Rp 45' },
              ].map((row, i, arr) => (
                <div
                  key={row.label}
                  style={{
                    padding: '14px 16px',
                    borderRight: i % 2 === 0 ? '1px solid rgba(211,212,192,0.08)' : 'none',
                    borderBottom: i < arr.length - 2 ? '1px solid rgba(211,212,192,0.08)' : 'none',
                    backgroundColor: i % 2 === 0 ? '#060E18' : '#0A2947',
                  }}
                >
                  <div style={{ fontSize: '11px', color: '#4A5E72', fontWeight: 500, marginBottom: '4px' }}>{row.label}</div>
                  <div
                    style={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: '13px',
                      fontWeight: 700,
                      color: '#F3E4C9',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {row.value}
                  </div>
                </div>
              ))}
            </div>

            <a href="#konsultasi" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Klaim Sesi Audit Strategi
            </a>

            <p style={{ fontSize: '11px', color: '#4A5E72', marginTop: '12px', lineHeight: 1.5, textAlign: 'center' }}>
              Kalkulasi berdasarkan rata-rata historis klien aktif PT Sentosa Digital Marketing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
