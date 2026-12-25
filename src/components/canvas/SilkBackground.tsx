import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useExperience } from '../../context/ExperienceContext';

const SILK_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const SILK_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uWavePulse;
  uniform float uAmplitude;
  uniform float uIsLight;
  uniform vec2 uPointer;
  uniform vec2 uResolution;
  uniform vec3 uBgColor;
  uniform vec3 uLineColor;
  uniform vec3 uGlowColor;

  varying vec2 vUv;

  // Compact 2D value noise + fbm for silky liquid ribbons
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    // Subtle pointer pull
    vec2 mouse = uPointer * vec2(aspect * 0.35, 0.35);
    float mouseDist = length(p - mouse);
    float mouseHalo = exp(-mouseDist * 2.1);

    float t = uTime * 0.16;
    vec2 q = vec2(fbm(p * 1.45 + vec2(t, -t * 0.6)), fbm(p * 1.35 + vec2(-t * 0.5, t * 0.8)));
    vec2 r = vec2(fbm(p * 1.7 + q * (1.2 + uAmplitude) + vec2(1.7, 9.2) + t * 0.4),
                  fbm(p * 1.7 + q * (1.2 + uAmplitude) + vec2(8.3, 2.8) - t * 0.35));

    float silk = fbm(p * 1.25 + r * 1.15);

    // Diagonal light ribbon crests
    float ribbon = smoothstep(0.32, 0.82, silk);
    float crest = pow(smoothstep(0.48, 0.9, sin(silk * 9.0 - t * 2.0 + mouseDist * 1.2) * 0.5 + 0.5), 3.0);

    // Blend intensity tuned for crisp WCAG AA/AAA text contrast in both dark & light mode
    float silkStrength = (uIsLight > 0.5 ? 0.09 : 0.15) * (0.7 + uAmplitude * 0.45);
    float crestStrength = (uIsLight > 0.5 ? 0.06 : 0.10) + uWavePulse * 0.06;

    vec3 col = uBgColor;
    col = mix(col, uLineColor, ribbon * silkStrength);
    col = mix(col, uGlowColor, crest * crestStrength);
    col = mix(col, uGlowColor, mouseHalo * (uIsLight > 0.5 ? 0.05 : 0.08));

    // Gentle top-center ambient lift
    float topGlow = exp(-length((uv - vec2(0.5, 0.92)) * vec2(1.3, 2.2)) * 1.5);
    col = mix(col, uLineColor, topGlow * (uIsLight > 0.5 ? 0.04 : 0.07));

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const SilkBackground: React.FC = () => {
  const { preset, resolvedTheme, prefersReducedMotion, interactionRef } = useExperience();
  const { size } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 1.5 },
      uWavePulse: { value: 0 },
      uAmplitude: { value: preset.shaderUniforms.uWaveAmplitude },
      uIsLight: { value: resolvedTheme === 'light' ? 1.0 : 0.0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uBgColor: { value: new THREE.Color(preset.palette.bg) },
      uLineColor: { value: new THREE.Color(preset.shaderUniforms.uColorLine) },
      uGlowColor: { value: new THREE.Color(preset.shaderUniforms.uColorGlow) },
    }),
    []
  );

  const targetBg = useMemo(() => new THREE.Color(), []);
  const targetLine = useMemo(() => new THREE.Color(), []);
  const targetGlow = useMemo(() => new THREE.Color(), []);

  useFrame((_, delta) => {
    if (typeof document !== 'undefined' && document.hidden) return;
    const dt = Math.min(delta, 0.05);
    const inter = interactionRef.current;
    const cfg = preset.shaderUniforms;
    const motionFactor = prefersReducedMotion ? 0.0 : 1.0;

    inter.wavePulse = THREE.MathUtils.lerp(inter.wavePulse, 0, dt * 2.2);

    uniforms.uTime.value += dt * (0.85 + cfg.uWaveSpeed) * motionFactor;
    uniforms.uWavePulse.value = inter.wavePulse;
    uniforms.uAmplitude.value = THREE.MathUtils.lerp(
      uniforms.uAmplitude.value,
      cfg.uWaveAmplitude,
      dt * 4.0
    );
    uniforms.uIsLight.value = resolvedTheme === 'light' ? 1.0 : 0.0;
    uniforms.uResolution.value.set(size.width, size.height);
    uniforms.uPointer.value.x = THREE.MathUtils.lerp(uniforms.uPointer.value.x, inter.pointerX, dt * 3.5);
    uniforms.uPointer.value.y = THREE.MathUtils.lerp(uniforms.uPointer.value.y, inter.pointerY, dt * 3.5);

    targetBg.set(preset.palette.bg);
    targetLine.set(cfg.uColorLine);
    targetGlow.set(cfg.uColorGlow);

    uniforms.uBgColor.value.lerp(targetBg, dt * 5.0);
    uniforms.uLineColor.value.lerp(targetLine, dt * 4.5);
    uniforms.uGlowColor.value.lerp(targetGlow, dt * 4.5);
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={SILK_VERTEX_SHADER}
        fragmentShader={SILK_FRAGMENT_SHADER}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
};
