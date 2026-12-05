import React, { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import * as THREE from 'three';
import brainImage from '../../assets/human-brain.jpg';
import { useMotionAndDevice } from './ThreeCanvasShell';

function FloatingStudioParticles({ count = 30, reducedMotion = false }) {
  const pointsRef = useRef();

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#FFFCF8'),
      new THREE.Color('#E8D5C5'),
      new THREE.Color('#C98268'),
    ];

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 * 2.2;
      const radius = 1.4 + (i % 5) * 0.36;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = (((i * 0.6180339) % 1) - 0.5) * 2.6;
      pos[i * 3 + 2] = Math.sin(angle) * 0.9;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state) => {
    if (reducedMotion || !pointsRef.current) return;
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y = t * 0.04;
    pointsRef.current.position.y = Math.sin(t * 0.5) * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function HumanBrainScene({
  variant = 'hero',
  showParticles = false,
  className = 'w-full h-full',
}) {
  const { prefersReducedMotion, isMobile, webglSupported } = useMotionAndDevice();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 20 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const floatAnimation = prefersReducedMotion
    ? undefined
    : variant === 'calm'
    ? { scale: [1.03, 1.06, 1.03], y: [0, -4, 0] }
    : { scale: [1.04, 1.055, 1.04], y: [0, -6, 0] };

  const floatTransition =
    variant === 'calm'
      ? { duration: 8, repeat: Infinity, ease: 'easeInOut' }
      : { duration: 6, repeat: Infinity, ease: 'easeInOut' };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden select-none bg-[#E8D5C5]/50 ${className}`}
      style={{ perspective: '1100px' }}
    >
      {/* Interactive 3D Perspective Layer wrapping the studio brain render */}
      <motion.div
        style={
          prefersReducedMotion || isMobile
            ? undefined
            : { rotateX, rotateY, transformStyle: 'preserve-3d' }
        }
        animate={floatAnimation}
        transition={floatTransition}
        className="w-full h-full relative"
      >
        <img
          src={brainImage}
          alt="Warm terracotta 3D human brain illustration"
          className="w-full h-full object-cover object-center scale-[1.06]"
          loading="eager"
          decoding="async"
        />
      </motion.div>

      {/* Soft warm edge blend matching Terracotta + Beige palette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, transparent 56%, rgba(245, 239, 230, 0.38) 88%, rgba(245, 239, 230, 0.65) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Optional subtle 3D floating particles on Homepage hero */}
      {showParticles && webglSupported && !prefersReducedMotion && (
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <Suspense fallback={null}>
            <Canvas
              camera={{ position: [0, 0, 4.4], fov: 42 }}
              dpr={isMobile ? [1, 1.2] : [1, 1.5]}
              gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
            >
              <FloatingStudioParticles
                count={isMobile ? 16 : 30}
                reducedMotion={prefersReducedMotion}
              />
            </Canvas>
          </Suspense>
        </div>
      )}
    </div>
  );
}
