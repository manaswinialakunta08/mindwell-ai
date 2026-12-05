import React, { useEffect, useState } from 'react';
import brainImage from '../../assets/human-brain.jpg';

export function useMotionAndDevice() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setPrefersReducedMotion(mq.matches);
    const updateSize = () => setIsMobile(window.innerWidth < 768);

    updateMotion();
    updateSize();

    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      setWebglSupported(Boolean(gl));
    } catch {
      setWebglSupported(false);
    }

    mq.addEventListener?.('change', updateMotion);
    window.addEventListener('resize', updateSize);
    return () => {
      mq.removeEventListener?.('change', updateMotion);
      window.removeEventListener('resize', updateSize);
    };
  }, []);

  return { prefersReducedMotion, isMobile, webglSupported };
}

export function ThreeFallback({ label = 'Loading brain visual...' }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-center p-6 bg-[#F5EFE6]">
      <div className="w-10 h-10 rounded-full border-2 border-[#E8D5C5] border-t-[#C98268] animate-spin" />
      <span className="text-xs font-medium tracking-wide text-[#8C796B]">
        {label}
      </span>
    </div>
  );
}

export function StaticBrainFallback({ label = 'Human brain illustration' }) {
  return (
    <div className="w-full h-full overflow-hidden">
      <img
        src={brainImage}
        alt={label}
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
}
