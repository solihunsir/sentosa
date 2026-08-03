import React from 'react';

const cases = [
  {
    index: '01',
    category: 'Fashion E-commerce',
    client: 'Brand Apparel Lokal (Skala Enterprise)',
    period: '6 bulan kampanye',
    challenge:
      'ROAS tertahan di 1.9× dengan biaya iklan terus meningkat tanpa korelasi terhadap kenaikan omset yang terukur.',
    solution:
      'Restrukturisasi total funnel iklan Meta, pengujian masal konten UGC, integrasi CPAS Shopee Mall.',
    metrics: [
      { label: 'Pendapatan bulanan', before: 'Rp 320 juta', after: 'Rp 1,85 miliar' },
      { label: 'Blended ROAS', before: '1.9×', after: '6.4×' },
      { label: 'Customer Acquisition Cost', before: 'Rp 145 rb', after: 'Rp 52 rb' },
    ],
  },
  {
    index: '02',
    category: 'Beauty & Skincare D2C',
    client: 'Brand Skincare Direct-to-Consumer',
    period: '4 bulan kampanye',
    challenge:
      'Ketergantungan penuh pada iklan berbayar, trafik organik mendekati nol, dan tingkat pembelian ulang sangat rendah.',
    solution:
      'Google PMax Ads, SEO berbasis topik cluster, dan otomatisasi retention via WhatsApp dan Email CRM.',
    metrics: [
      { label: 'Trafik organik bulanan', before: '1.200', after: '84.000' },
      { label: 'Repeat order rate', before: '8%', after: '34%' },
      { label: 'Net profit margin', before: '11%', after: '38%' },
    ],
  },
  {
    index: '03',
    category: 'B2B Logistics Enterprise',
    client: 'Perusahaan Kargo & Logistik B2B',
    period: '8 bulan kampanye',
    challenge:
      'Leads yang masuk dari iklan digital tidak memiliki kapasitas keputusan pengadaan — bukan Qualified Sales Leads.',
    solution:
      'Google Ads Search khusus kata kunci intent keputusan tinggi, landing page CRO terpisah per segmen industri.',
    metrics: [
      { label: 'Qualified leads bulanan', before: '15', after: '140' },
      { label: 'Nilai kontrak baru', before: 'Rp 1,2 miliar', after: 'Rp 8,6 miliar' },
      { label: 'Sales close rate', before: '5%', after: '22%' },
    ],
  },
];

export default function CaseStudies() {
  return (
    <section
      id="case-study"
      style={{
        backgroundColor: '#0A2947',
        borderBottom: '1px solid rgba(211,212,192,0.1)',
        paddingBlock: '80px',
      }}
    >
      <div className="container-tight">
        {/* Header */}
        <div style={{ marginBottom: '48px' }}>
          <span className="section-label">Studi Kasus</span>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'flex-end', gap: '24px' }}>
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
              Hasil Terukur dari Klien Aktif
            </h2>
            <a href="#konsultasi" className="btn-secondary" style={{ flexShrink: 0, fontSize: '12px' }}>
              Lihat semua kasus
            </a>
          </div>
        </div>

        {/* Case Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0', border: '1px solid rgba(211,212,192,0.1)', borderRadius: '6px', overflow: 'hidden' }}>
          {cases.map((cs, i) => (
            <div
              key={cs.index}
              style={{
                backgroundColor: i % 2 === 0 ? '#0E3257' : '#060E18',
                borderBottom: i < cases.length - 1 ? '1px solid rgba(211,212,192,0.08)' : 'none',
                padding: '36px',
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px' }}>
                {/* Left: Context */}
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      marginBottom: '16px',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: '11px',
                        fontWeight: 600,
                        color: '#2196F3',
                        letterSpacing: '0.06em',
                      }}
                    >
                      {cs.index}
                    </span>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#4A5E72',
                      }}
                    >
                      {cs.category}
                    </span>
                    <span style={{ color: '#2A3D52', fontSize: '11px' }}>·</span>
                    <span style={{ fontSize: '11px', color: '#4A5E72', fontWeight: 400 }}>{cs.period}</span>
                  </div>

                  <h3
                    style={{
                      fontSize: '14.5px',
                      fontWeight: 700,
                      color: '#ffffff',
                      letterSpacing: '-0.015em',
                      marginBottom: '20px',
                      lineHeight: 1.3,
                    }}
                  >
                    {cs.client}
                  </h3>

                  <div style={{ marginBottom: '12px' }}>
                    <div
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: '#4A5E72',
                        marginBottom: '6px',
                      }}
                    >
                      Tantangan
                    </div>
                    <p style={{ fontSize: '13px', color: '#8E9BAE', lineHeight: 1.6, margin: 0 }}>
                      {cs.challenge}
                    </p>
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: '#4A5E72',
                        marginBottom: '6px',
                        marginTop: '16px',
                      }}
                    >
                      Solusi
                    </div>
                    <p style={{ fontSize: '13px', color: '#8E9BAE', lineHeight: 1.6, margin: 0 }}>
                      {cs.solution}
                    </p>
                  </div>
                </div>

                {/* Right: Metrics Table */}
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
                    Hasil
                  </div>
                  <div style={{ border: '1px solid rgba(211,212,192,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                    {/* Table Header */}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr auto auto',
                        gap: '0',
                        padding: '10px 16px',
                        backgroundColor: '#0A2947',
                        borderBottom: '1px solid rgba(211,212,192,0.08)',
                      }}
                    >
                      <span style={{ fontSize: '11px', fontWeight: 600, color: '#4A5E72', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Metrik</span>
                      <span style={{ fontSize: '11px', fontWeight: 600, color: '#4A5E72', letterSpacing: '0.06em', textTransform: 'uppercase', textAlign: 'right', paddingRight: '24px' }}>Sebelum</span>
                      <span style={{ fontSize: '11px', fontWeight: 600, color: '#64B5F6', letterSpacing: '0.06em', textTransform: 'uppercase', textAlign: 'right' }}>Sesudah</span>
                    </div>
                    {cs.metrics.map((m, j) => (
                      <div
                        key={m.label}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1fr auto auto',
                          gap: '0',
                          padding: '12px 16px',
                          borderBottom: j < cs.metrics.length - 1 ? '1px solid rgba(211,212,192,0.06)' : 'none',
                          backgroundColor: 'transparent',
                        }}
                      >
                        <span style={{ fontSize: '12.5px', color: '#8E9BAE', fontWeight: 400 }}>{m.label}</span>
                        <span style={{ fontSize: '12.5px', color: '#4A5E72', textDecoration: 'line-through', textAlign: 'right', paddingRight: '24px', fontWeight: 400 }}>{m.before}</span>
                        <span style={{ fontSize: '13px', color: '#F3E4C9', fontWeight: 700, textAlign: 'right', letterSpacing: '-0.015em' }}>{m.after}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ marginTop: '20px' }}>
                    <a
                      href="#konsultasi"
                      className="btn-secondary"
                      style={{ fontSize: '12px', width: '100%', justifyContent: 'center' }}
                    >
                      Diskusikan kasus serupa
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
