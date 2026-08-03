import React, { useState } from 'react';

export default function CtaBanner() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() && phone.trim()) {
      const msg = `Halo Pak Indra, saya ${name} ingin konsultasi tentang ${service || 'layanan Sentosa Digital Marketing'}. Nomor saya: ${phone}`;
      window.open(`https://wa.me/6281377994525?text=${encodeURIComponent(msg)}`, '_blank');
      setSubmitted(true);
    }
  };

  return (
    <section
      id="konsultasi"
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
            gridTemplateColumns: '1fr 400px',
            gap: '64px',
            alignItems: 'flex-start',
          }}
          className="cta-grid"
        >
          {/* Left: Copy */}
          <div>
            <span className="section-label">Hubungi Kami</span>
            <h2
              style={{
                fontSize: 'clamp(1.4rem, 3vw, 2rem)',
                fontWeight: 700,
                letterSpacing: '-0.025em',
                color: '#ffffff',
                margin: '0 0 20px',
                lineHeight: 1.2,
                maxWidth: '480px',
              }}
            >
              Siap Mengembangkan Bisnis Anda Secara Digital?
            </h2>

            <p style={{ fontSize: '14px', color: '#8E9BAE', lineHeight: 1.65, marginBottom: '36px', maxWidth: '420px' }}>
              Konsultasikan kebutuhan digital marketing Anda langsung dengan tim kami. Gratis, tanpa komitmen.
            </p>

            {/* Contact Options */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                {
                  label: 'WhatsApp Langsung',
                  value: '+62 813-7799-4525',
                  href: 'https://wa.me/6281377994525',
                },
                {
                  label: 'Email',
                  value: 'SantosaDigitalMarketing@gmail.com',
                  href: 'mailto:SantosaDigitalMarketing@gmail.com',
                },
                {
                  label: 'Kantor',
                  value: 'Jl. Jend. Sudirman No.7f, Simpang Tiga, Bukit Raya, Pekanbaru, Riau 28288',
                  href: 'https://maps.google.com/?q=Jl.+Jend.+Sudirman+No.7f+Simpang+Tiga+Bukit+Raya+Pekanbaru',
                },
                {
                  label: 'Jam Kerja',
                  value: 'Senin – Jumat, 09.00 – 17.00 WIB',
                  href: null,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: 'flex',
                    gap: '14px',
                    alignItems: 'flex-start',
                    padding: '14px 18px',
                    backgroundColor: '#0E3257',
                    border: '1px solid rgba(211,212,192,0.08)',
                    borderRadius: '8px',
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
                    <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.06em', color: '#4A5E72', textTransform: 'uppercase', marginBottom: '3px' }}>{item.label}</div>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ fontSize: '13px', color: '#B8BAA3', textDecoration: 'none', fontWeight: 500 }}
                        onMouseEnter={(e) => (e.target.style.color = '#ffffff')}
                        onMouseLeave={(e) => (e.target.style.color = '#B8BAA3')}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <div style={{ fontSize: '13px', color: '#B8BAA3' }}>{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div>
            <div
              style={{
                backgroundColor: '#0E3257',
                border: '1px solid rgba(211,212,192,0.12)',
                borderRadius: '10px',
                padding: '32px',
              }}
            >
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '24px 0' }}>
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      backgroundColor: '#0A2947',
                      border: '1px solid rgba(33,150,243,0.4)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 20px',
                      fontSize: '22px',
                      color: '#64B5F6',
                    }}
                  >
                    ✓
                  </div>
                  <h3
                    style={{
                      fontSize: '15px',
                      fontWeight: 700,
                      color: '#ffffff',
                      marginBottom: '10px',
                    }}
                  >
                    WhatsApp Dibuka!
                  </h3>
                  <p style={{ fontSize: '13px', color: '#8E9BAE', lineHeight: 1.6 }}>
                    Pesan sudah disiapkan, silakan kirim ke WhatsApp Pak Indra (+62 813-7799-4525) untuk memulai konsultasi.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    style={{
                      marginTop: '16px',
                      fontSize: '12px',
                      color: '#64B5F6',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                      fontFamily: 'inherit',
                    }}
                  >
                    Kirim lagi
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3
                    style={{
                      fontSize: '14px',
                      fontWeight: 700,
                      color: '#ffffff',
                      letterSpacing: '-0.015em',
                      marginBottom: '24px',
                    }}
                  >
                    Kirim Pesan via WhatsApp
                  </h3>

                  <div style={{ marginBottom: '14px' }}>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '11px',
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#6B7D90',
                        marginBottom: '6px',
                      }}
                    >
                      Nama Anda
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Ahmad Fauzi"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="field"
                    />
                  </div>

                  <div style={{ marginBottom: '14px' }}>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '11px',
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#6B7D90',
                        marginBottom: '6px',
                      }}
                    >
                      Nomor WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="0812-XXXX-XXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="field"
                    />
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '11px',
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#6B7D90',
                        marginBottom: '6px',
                      }}
                    >
                      Layanan yang Dibutuhkan
                    </label>
                    <select
                      className="field"
                      style={{ cursor: 'pointer' }}
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                    >
                      <option value="">Pilih layanan</option>
                      <option>Jasa Pembuatan Landing Page</option>
                      <option>Jasa Pengelolaan Website</option>
                      <option>Jasa Membangun Tim Digital Marketing</option>
                      <option>Program PKL / Magang SMK</option>
                      <option>Konsultasi Digital Marketing</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ width: '100%', justifyContent: 'center', padding: '12px 20px' }}
                  >
                    Kirim via WhatsApp
                  </button>

                  <p style={{ fontSize: '11px', color: '#4A5E72', marginTop: '12px', textAlign: 'center', lineHeight: 1.5 }}>
                    Anda akan diarahkan ke WhatsApp Bapak Indra (+62 813-7799-4525)
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
