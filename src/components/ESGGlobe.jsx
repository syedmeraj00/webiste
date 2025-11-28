import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ESGGlobe = () => {
  const ref = useRef();
  const particlesRef = useRef();

  // Generate sphere points
  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(2000 * 3);
    const colors = new Float32Array(2000 * 3);
    
    const colorPalette = [
      new THREE.Color('#4F46E5'), // Indigo
      new THREE.Color('#06B6D4'), // Cyan
      new THREE.Color('#10B981'), // Emerald
      new THREE.Color('#F59E0B'), // Amber
    ];

    for (let i = 0; i < 2000; i++) {
      // Sphere distribution
      const radius = 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      
      // Random colors from palette
      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    
    return [positions, colors];
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.1;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
    
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group>
      {/* Main Globe */}
      <mesh ref={ref} position={[3, 0, -2]}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial
          color="#1E293B"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Particle Cloud */}
      <Points ref={particlesRef} positions={positions} colors={colors}>
        <PointMaterial
          size={0.02}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </Points>

      {/* Orbiting Elements */}
      <OrbitingElements />
    </group>
  );
};

const OrbitingElements = () => {
  const groupRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {[...Array(8)].map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i / 8) * Math.PI * 2) * 4,
            Math.sin(i) * 0.5,
            Math.sin((i / 8) * Math.PI * 2) * 4
          ]}
        >
          <boxGeometry args={[0.1, 0.1, 0.1]} />
          <meshStandardMaterial color="#4F46E5" />
        </mesh>
      ))}
    </group>
  );
};

export default ESGGlobe;