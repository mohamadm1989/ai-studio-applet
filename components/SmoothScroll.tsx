'use client';

import { ReactLenis, useLenis } from 'lenis/react';
import { ReactNode } from 'react';

export default function SmoothScroll({ children }: { children: ReactNode }) {
  // lenis/react provides a standard wrapper that handles the setup and teardown
  // Options match the request: "Use slight scroll easing for premium feel"
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}
