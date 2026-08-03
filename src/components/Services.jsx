import React from 'react';

const services = [
  {
    id: 'landing',
    index: '01',
    title: 'Jasa Pembuatan Landing Page',
    description:
      'Kami membuat landing page profesional yang menarik, cepat, dan dioptimalkan untuk konversi. Desain modern yang disesuaikan dengan brand Anda untuk mengubah pengunjung menjadi pelanggan.',
    features: [
      'Desain modern & responsif (mobile-friendly)',
      'Optimasi kecepatan halaman (PageSpeed tinggi)',
      'Integrasi WhatsApp & form kontak',
      'Selesai dalam waktu cepat',
    ],
  },
  {
    id: 'website',
    index: '02',
    title: 'Jasa Pengelolaan Website',
    description:
      'Kami mengelola website bisnis Anda secara profesional — mulai dari update konten, pemeliharaan teknis, keamanan, hingga peningkatan performa agar website Anda selalu optimal.',
    features: [
      'Update konten & produk rutin',
      'Pemeliharaan teknis & keamanan',
      'Backup data berkala',
      'Laporan performa bulanan',
    ],
  },
  {
    id: 'marketing',
    index: '03',
    title: 'Jasa Membangun Tim Digital Marketing',
    description:
      'Kami membantu perusahaan Anda membangun tim digital marketing internal yang handal — dari rekrutmen, pelatihan, hingga strategi pemasaran digital yang terstruktur dan terukur.',
    features: [
      'Konsultasi strategi digital marketing',
      'Pelatihan tim internal perusahaan',
      'Setup iklan Meta & Google Ads',
      'Pengelolaan media sosial perusahaan',
    ],
  },
  {
    id: 'pkl',
    index: '04',
    title: 'Program PKL / Magang SMK',
    description:
      'Kami menerima siswa PKL/magang dari SMK berbagai jurusan. Program magang tersedia secara Online, Hybrid, dan Offline. Siswa mendapatkan pengalaman nyata di dunia digital marketing.',
    features: [
      'Magang Online / Hybrid / Offline',
      'Jurusan: Bisnis Digital, RPL/PPLG, TKJ/TJKT',
      'Jurusan: DKV/Multimedia, Broadcasting, Animasi',
      'Jurusan: MPLB / Administrasi Perkantoran',
    ],
  },
];

export default function Services() {
  return (
    <section
      id="layanan"
      style={{
        backgroundColor: '#0A2947',
        borderBottom: '1px solid rgba(211,212,192,0.1)',
        paddingBlock: '80px',
      }}
    >
      <div className="container-tight">
        {/* Header */}
        <div style={{ marginBottom: '52px', textAlign: 'center' }}>
          <span className="section-label">Layanan Kami</span>
          <h2
            style={{
              fontSize: 'clamp(1.4rem, 3vw, 2rem)',
              fontWeight: 700,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              margin: '0 auto',
              lineHeight: 1.2,
              maxWidth: '600px',
            }}
          >
            Layanan Digital Marketing Profesional untuk Bisnis & Pendidikan
          </h2>
          <p style={{ fontSize: '14px', color: '#8E9BAE', marginTop: '12px', maxWidth: '500px', margin: '12px auto 0' }}>
            Dari pembuatan website hingga program magang — kami hadir sebagai mitra digital terpercaya Anda.
          </p>
        </div>

        {/* Services Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
          }}
        >
          {services.map((sv) => (
            <div
              key={sv.id}
              style={{
                backgroundColor: '#0E3257',
                border: '1px solid rgba(211,212,192,0.1)',
                borderRadius: '10px',
                padding: '32px 28px',
                transition: 'border-color 0.2s ease, transform 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(33,150,243,0.4)';
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(211,212,192,0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {/* Index */}
              <div style={{ marginBottom: '16px' }}>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    color: '#64B5F6',
                    fontFamily: '"JetBrains Mono", monospace',
                  }}
                >
                  {sv.index}
                </span>
              </div>

              {/* Title */}
              <h3
                style={{
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  marginBottom: '12px',
                  lineHeight: 1.3,
                  letterSpacing: '-0.015em',
                }}
              >
                {sv.title}
              </h3>

              {/* Description */}
              <p style={{ fontSize: '13.5px', color: '#8E9BAE', lineHeight: 1.65, marginBottom: '20px' }}>
                {sv.description}
              </p>

              {/* Features */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {sv.features.map((f, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <div
                      style={{
                        width: '4px',
                        height: '4px',
                        borderRadius: '50%',
                        backgroundColor: '#2196F3',
                        flexShrink: 0,
                        marginTop: '6px',
                      }}
                    />
                    <span style={{ fontSize: '12.5px', color: '#B8BAA3', lineHeight: 1.4 }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <a
            href="https://wa.me/6281377994525?text=Halo%20Pak%20Indra%2C%20saya%20ingin%20tahu%20lebih%20lanjut%20tentang%20layanan%20Sentosa%20Digital%20Marketing"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Diskusikan Kebutuhan Anda
          </a>
        </div>
      </div>
    </section>
  );
}
