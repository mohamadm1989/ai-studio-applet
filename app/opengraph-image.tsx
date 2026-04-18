import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const size = {
    width: 1200,
    height: 630,
};
export const contentType = 'image/png';

export default function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'sans-serif',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '40px', marginBottom: '40px' }}>
                    <svg
                        width="180"
                        height="180"
                        viewBox="0 0 40 40"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M5 40V20C5 11.7157 11.7157 5 20 5C28.2843 5 35 11.7157 35 20V40"
                            stroke="#1e3a8a"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M13 40V22C13 18.134 16.134 15 20 15C23.866 15 27 18.134 27 22V40"
                            stroke="#38bdf8"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M20 22V32M15 27H25"
                            stroke="#1e3a8a"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '72px', fontWeight: 'bold', color: '#0f172a' }}>
                            Klinik <span style={{ color: '#1e3a8a' }}>am Dom</span>
                        </span>
                        <span style={{ fontSize: '24px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#64748b', marginTop: '10px' }}>
                            Medizinische Exzellenz in Köln
                        </span>
                    </div>
                </div>
                <div style={{ fontSize: '32px', color: '#1e3a8a', fontWeight: '500' }}>
                    Spitzenmedizin im Herzen der Stadt
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
