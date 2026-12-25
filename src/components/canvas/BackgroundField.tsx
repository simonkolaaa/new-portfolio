import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useExperience } from '../../context/ExperienceContext';

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScrollProgress;
  uniform float uPointSize;
  uniform vec2 uPointer;

  attribute float aScale;
  attribute vec3 aRandom;

  varying float vAlpha;

  void main() {
    vec3 pos = position;
    pos.x += sin(uTime * 0.2 * aRandom.x + pos.y * 0.4) * 0.14;
    pos.y += cos(uTime * 0.18 * aRandom.y + pos.x * 0.35) * 0.14 + uScrollProgress * 0.45;
    pos.z += sin(uTime * 0.22 * aRandom.z) * 0.18;

    vec2 pWorld = uPointer * vec2(3.8, 2.2);
    vec2 diff = pos.xy - pWorld;
    float d = length(diff);
    if (d > 0.001 && d < 2.2) {
      pos.xy += normalize(diff) * smoothstep(2.2, 0.0, d) * 0.22;
    }

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float atten = clamp(9.0 / -mvPos.z, 0.4, 2.0);
    gl_PointSize = uPointSize * aScale * atten;
    vAlpha = smoothstep(14.0, 2.0, -mvPos.z) * (0.14 + aScale * 0.2);
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord.xy - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float glow = smoothstep(0.5, 0.08, d);
    gl_FragColor = vec4(uColor, glow * vAlpha);
  }
`;

const MAX_PARTICLES = 180;

export const BackgroundField: React.FC = () => {
  const { preset, resolvedTheme, prefersReducedMotion, interactionRef } = useExperience();
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, scales, randoms } = useMemo(() => {
    const pos = new Float32Array(MAX_PARTICLES * 3);
    const scl = new Float32Array(MAX_PARTICLES);
    const rnd = new Float32Array(MAX_PARTICLES * 3);

    for (let i = 0; i < MAX_PARTICLES; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 16.0;
      pos[i3 + 1] = (Math.random() - 0.5) * 8.5;
      pos[i3 + 2] = -Math.random() * 6.0 - 1.5;

      scl[i] = 0.45 + Math.random() * 1.0;
      rnd[i3] = (Math.random() - 0.5) * 2;
      rnd[i3 + 1] = (Math.random() - 0.5) * 2;
      rnd[i3 + 2] = (Math.random() - 0.5) * 2;
    }

    return { positions: pos, scales: scl, randoms: rnd };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScrollProgress: { value: 0 },
      uPointSize: { value: preset.shaderUniforms.uParticleSize },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uColor: { value: new THREE.Color(preset.shaderUniforms.uColorGlow) },
    }),
    []
  );

  const targetColor = useMemo(() => new THREE.Color(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const inter = interactionRef.current;
    const cfg = preset.shaderUniforms;
    const motionFactor = prefersReducedMotion ? 0.1 : 1.0;

    uniforms.uTime.value += dt * cfg.uWaveSpeed * motionFactor;
    uniforms.uScrollProgress.value = THREE.MathUtils.lerp(
      uniforms.uScrollProgress.value,
      inter.scrollProgress,
      dt * 4.0
    );
    uniforms.uPointer.value.x = THREE.MathUtils.lerp(uniforms.uPointer.value.x, inter.pointerX, dt * 3.5);
    uniforms.uPointer.value.y = THREE.MathUtils.lerp(uniforms.uPointer.value.y, inter.pointerY, dt * 3.5);

    targetColor.set(cfg.uColorGlow);
    uniforms.uColor.value.lerp(targetColor, dt * 4.0);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry drawRange={{ start: 0, count: MAX_PARTICLES }}>
        <bufferAttribute attach="attributes-position" count={MAX_PARTICLES} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-aScale" count={MAX_PARTICLES} array={scales} itemSize={1} />
        <bufferAttribute attach="attributes-aRandom" count={MAX_PARTICLES} array={randoms} itemSize={3} />
      </bufferGeometry>
      <shaderMaterial
        key={resolvedTheme}
        vertexShader={PARTICLE_VERTEX_SHADER}
        fragmentShader={PARTICLE_FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={resolvedTheme === 'light' ? THREE.NormalBlending : THREE.AdditiveBlending}
      />
    </points>
  );
};
