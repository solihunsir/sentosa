import React from 'react';

export default function TrustBar() {
  const brands = [
    'Tokopedia', 'Shopee Mall', 'Paragon Technology',
    'Erigo Official', 'Kahf Men', 'Kopi Kenangan',
    'Somethinc', 'Gojek Enterprise', 'Wardah Cosmetics',
    'Eiger Indonesia',
  ];

  const doubled = [...brands, ...brands];

  return (
    <section
      style={{
        paddingBlock: '32px',
        backgroundColor: '#060E18',
        borderBottom: '1px solid rgba(211,212,192,0.08)',
      }}
    >
      {/* Label */}
      <div className="container-tight" style={{ marginBottom: '20px' }}>
        <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6B7D90' }}>
          Dipercaya oleh brand enterprise Indonesia
        </span>
      </div>

      {/* Marquee */}
      <div className="marquee-container">
        <div className="marquee-track">
          {doubled.map((brand, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '32px',
                paddingInline: '28px',
                borderRight: '1px solid rgba(211,212,192,0.08)',
                whiteSpace: 'nowrap',
              }}
            >
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#4A5E72',
                  transition: 'color 0.2s ease',
                  cursor: 'default',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
