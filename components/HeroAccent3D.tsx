"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, Torus } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function FloatingRing() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.15;
      ref.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
      <Torus ref={ref} args={[1.1, 0.32, 64, 128]}>
        <MeshTransmissionMaterial
          transmission={1}
          thickness={0.6}
          roughness={0.05}
          ior={1.5}
          chromaticAberration={0.05}
          anisotropy={0.3}
          distortion={0.4}
          distortionScale={0.5}
          temporalDistortion={0.1}
          color="#FBF8F2"
          attenuationColor="#D08C61"
          attenuationDistance={1.2}
          background={new THREE.Color("#FBF8F2")}
        />
      </Torus>
    </Float>
  );
}

function CopperOrb() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.15;
    }
  });

  return (
    <mesh ref={ref} position={[1.6, -0.4, -1]}>
      <sphereGeometry args={[0.35, 64, 64]} />
      <meshStandardMaterial
        color="#B45A3C"
        metalness={0.95}
        roughness={0.18}
      />
    </mesh>
  );
}

export default function HeroAccent3D() {
  const [paused, setPaused] = useState(true);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Pause when not in viewport (perf on mobile)
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setPaused(!entry.isIntersecting),
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Detect mobile to drop DPR / disable AA
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    setIsMobile(window.matchMedia("(max-width: 768px)").matches);
  }, []);

  return (
    <div
      ref={wrapRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden
    >
      <Canvas
        frameloop={paused ? "never" : "always"}
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: "high-performance",
        }}
        camera={{ position: [0, 0, 4.5], fov: 38 }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[2, 3, 4]} intensity={1.1} />
        <directionalLight position={[-3, -2, 2]} intensity={0.4} color="#D08C61" />
        <FloatingRing />
        {!isMobile && <CopperOrb />}
      </Canvas>
    </div>
  );
}
