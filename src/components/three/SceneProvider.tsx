"use client";

import { Suspense, useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useDevicePerformance } from "@/hooks/useDevicePerformance";

// ─── 1. Ultra-subtle atmospheric gradient background ───
function AtmosphericGradient() {
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uScroll;
        varying vec2 vUv;
        void main() {
          vec3 deepSpace = vec3(0.019, 0.027, 0.043);
          vec3 spaceNavy = vec3(0.043, 0.070, 0.125);

          float gradient = smoothstep(0.0, 1.0, vUv.y);
          float depthShift = clamp(1.0 - uScroll * 0.8, 0.0, 1.0);

          vec3 color = mix(deepSpace, spaceNavy, gradient * 0.25 * depthShift);

          // Very faint horizon warmth at bottom — fades as you scroll
          color += vec3(0.02, 0.015, 0.005) * pow(1.0 - vUv.y, 4.0) * depthShift * 0.5;

          // Ultra-subtle nebula shimmer
          float nebula = sin(vUv.x * 2.5 + uTime * 0.02) * sin(vUv.y * 1.8 + uTime * 0.015) * 0.006;
          color += vec3(nebula * 0.15, nebula * 0.3, nebula * 0.6);

          gl_FragColor = vec4(color, 1.0);
        }
      `,
      depthWrite: false,
      depthTest: false,
    });
  }, []);

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.elapsedTime;
    if (typeof window !== "undefined") {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      material.uniforms.uScroll.value = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    }
  });

  return (
    <mesh renderOrder={-1000} frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

// ─── 2. Minimal starfield — very low count, slow drift ───
function MinimalStarfield() {
  const pointsRef = useRef<THREE.Points>(null);
  const tier = useDevicePerformance();
  const count = tier === "low" ? 80 : tier === "medium" ? 150 : 250;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 2] = -(Math.random() * 40 + 5);
    }
    return pos;
  }, [count]);

  const sizes = useMemo(() => {
    const s = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      s[i] = Math.random() * 0.08 + 0.02;
    }
    return s;
  }, [count]);

  useFrame(() => {
    if (!pointsRef.current) return;
    // Extremely slow parallax drift — barely perceptible
    const scrollY = typeof window !== "undefined" ? window.scrollY : 0;
    pointsRef.current.position.y = scrollY * 0.003;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#D7E0E8"
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// ─── 3. Very subtle mouse parallax for depth — no scroll camera movement ───
function SubtleMouseParallax() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame(() => {
    // Smooth damp
    mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.04;
    mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.04;

    // Extremely subtle camera sway — ±0.15 units max
    camera.position.x = mouse.current.x * 0.15;
    camera.position.y = -mouse.current.y * 0.1;
    camera.rotation.y = -mouse.current.x * 0.005;
    camera.rotation.x = mouse.current.y * 0.003;
  });

  return null;
}

// ─── Main Scene ───
export default function SceneProvider() {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return null;

  return (
    <div className="three-canvas-container" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: false,
        }}
        camera={{ position: [0, 0, 10], fov: 50 }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <AtmosphericGradient />
          <MinimalStarfield />
          <SubtleMouseParallax />
        </Suspense>
      </Canvas>
    </div>
  );
}
