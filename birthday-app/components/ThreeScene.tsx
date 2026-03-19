"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles, Environment, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function Heart({ position, scale, speed, color = "#ff4db8" }: { position: [number, number, number]; scale: number; speed: number; color?: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.3;
    meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.15;
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.3;
  });

  const heartShape = useMemo(() => {
    const shape = new THREE.Shape();
    const x = 0, y = 0;
    shape.moveTo(x, y + 0.3);
    shape.bezierCurveTo(x, y + 0.45, x - 0.08, y + 0.6, x - 0.3, y + 0.6);
    shape.bezierCurveTo(x - 0.6, y + 0.6, x - 0.6, y + 0.35, x - 0.6, y + 0.35);
    shape.bezierCurveTo(x - 0.6, y + 0.15, x - 0.4, y - 0.1, x, y - 0.35);
    shape.bezierCurveTo(x + 0.4, y - 0.1, x + 0.6, y + 0.15, x + 0.6, y + 0.35);
    shape.bezierCurveTo(x + 0.6, y + 0.35, x + 0.6, y + 0.6, x + 0.3, y + 0.6);
    shape.bezierCurveTo(x + 0.08, y + 0.6, x, y + 0.45, x, y + 0.3);
    return shape;
  }, []);

  const extrudeSettings = useMemo(() => ({ depth: 0.15, bevelEnabled: true, bevelSegments: 6, bevelSize: 0.04, bevelThickness: 0.04 }), []);

  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <extrudeGeometry args={[heartShape, extrudeSettings]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.9}
        />
      </mesh>
    </Float>
  );
}

function MovingSpotlight() {
  const lightRef = useRef<THREE.PointLight>(null);
  const { mouse, viewport } = useThree();

  useFrame(() => {
    if (lightRef.current) {
      lightRef.current.position.x = (mouse.x * viewport.width) / 2;
      lightRef.current.position.y = (mouse.y * viewport.height) / 2;
    }
  });

  return <pointLight ref={lightRef} intensity={2} color="#ff85c8" distance={10} />;
}

function FloatingOrb({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh position={position}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <MeshDistortMaterial color={color} speed={2} distort={0.4} radius={1} emissive={color} emissiveIntensity={0.5} />
      </mesh>
    </Float>
  );
}

function Stars() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Sparkles count={120} scale={15} size={2} speed={0.8} color="#ff85c8" opacity={0.8} />
      <Sparkles count={60} scale={12} size={3} speed={0.5} color="#ffffff" opacity={0.6} />
    </group>
  );
}

export default function ThreeScene() {
  return (
    <div className="absolute inset-0 z-0" style={{ pointerEvents: "none" }}>
      <Canvas
        camera={{ position: [0, 0, 7], fov: 50 }}
        gl={{ alpha: true, antialias: true, stencil: false, depth: true }}
        style={{ background: "transparent" }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#ffb3e0" />
        <pointLight position={[-10, -10, 5]} intensity={0.5} color="#d6006e" />
        
        <MovingSpotlight />

        <Heart position={[-4, 2, -1]} scale={0.6} speed={1.2} color="#ff4db8" />
        <Heart position={[4.2, -1.5, -2]} scale={0.4} speed={0.9} color="#ff85c8" />
        <Heart position={[-2.5, -2.5, -1.5]} scale={0.35} speed={1.5} color="#ff1a6e" />
        <Heart position={[3, 2.5, -2.5]} scale={0.5} speed={0.7} color="#ffb3e0" />
        <Heart position={[0.5, -3.5, -1]} scale={0.25} speed={1.1} color="#d6006e" />
        <Heart position={[-5, 0.5, -3]} scale={0.4} speed={0.85} color="#ff4db8" />
        <Heart position={[4.5, 1, -2]} scale={0.3} speed={1.3} color="#ff85c8" />
        
        {/* New 3D elements */}
        <FloatingOrb position={[-2, 1, -2]} color="#ff4db8" />
        <FloatingOrb position={[2, -2, -3]} color="#ff85c8" />
        <FloatingOrb position={[-3, -1, -4]} color="#ff1a6e" />

        <Stars />
        <Environment preset="sunset" />
      </Canvas>
    </div>
  );
}
