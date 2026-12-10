import { ImageResponse } from 'next/og';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export const alt = 'Gotam Dulhani — Software Engineer & AI Developer';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0b0b0a',
          color: '#f0eee5',
          padding: '64px',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-180px',
            right: '-120px',
            width: '520px',
            height: '520px',
            borderRadius: '9999px',
            background: 'rgba(214, 255, 92, 0.12)',
          }}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '18px',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: '#99988d',
          }}
        >
          <span>Gotam Dulhani</span>
          <span>Portfolio / 2026</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '20px',
            }}
          >
            <div style={{ width: '40px', height: '2px', background: '#d6ff5c' }} />
            <span
              style={{
                fontSize: '20px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#d6ff5c',
              }}
            >
              Software Engineer · AI · Full-Stack
            </span>
          </div>
          <span
            style={{
              fontSize: '92px',
              fontWeight: 700,
              letterSpacing: '-0.055em',
              lineHeight: 0.95,
            }}
          >
            Building intelligent
          </span>
          <span
            style={{
              fontSize: '92px',
              fontWeight: 400,
              fontStyle: 'italic',
              letterSpacing: '-0.04em',
              lineHeight: 0.95,
              color: '#d6ff5c',
            }}
          >
            software with soul.
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(240, 238, 229, 0.15)',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#99988d',
          }}
        >
          <span>FAST-NUCES ’27 · Karachi, PK</span>
          <span style={{ color: '#f0eee5' }}>gotamdulhani.vercel.app</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
