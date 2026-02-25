/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Torus, Cylinder, Stars, Environment, Box, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const SurveillanceNode = ({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.getElapsedTime();
      ref.current.position.y = position[1] + Math.sin(t * 1.5 + position[0]) * 0.1;
      ref.current.rotation.y = t * 0.2;
    }
  });

  return (
    <Box ref={ref} args={[1, 1, 1]} position={position} scale={scale}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        metalness={0.9}
        roughness={0.1}
        wireframe
      />
    </Box>
  );
};

const DataStream = () => {
  const points = useMemo(() => {
    const p = new Float32Array(500 * 3);
    for (let i = 0; i < 500; i++) {
      p[i * 3] = (Math.random() - 0.5) * 10;
      p[i * 3 + 1] = (Math.random() - 0.5) * 10;
      p[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return p;
  }, []);

  const ref = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <Points ref={ref} positions={points}>
      <PointMaterial transparent color="#00ff41" size={0.05} sizeAttenuation={true} depthWrite={false} />
    </Points>
  );
};

export const SurveillanceHeroScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00ff41" />
        <Float speed={1} rotationIntensity={0.5} floatIntensity={0.5}>
          <SurveillanceNode position={[0, 0, 0]} color="#00ff41" scale={2} />
        </Float>
        
        <DataStream />

        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
           <SurveillanceNode position={[-4, 2, -2]} color="#ff3131" scale={0.8} />
           <SurveillanceNode position={[4, -2, -3]} color="#00ff41" scale={1} />
        </Float>

        <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
      </Canvas>
    </div>
  );
};

export const HardwareCoreScene: React.FC = () => {
  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[5, 5, 5]} angle={0.3} penumbra={1} intensity={2} color="#ff3131" />
        <Environment preset="night" />
        
        <Float rotationIntensity={0.5} floatIntensity={0.5} speed={1}>
          <group>
            {/* CPU Die */}
            <Box args={[2, 0.2, 2]} position={[0, 0, 0]}>
              <meshStandardMaterial color="#111" metalness={1} roughness={0.1} />
            </Box>
            
            {/* Intel ME Layer (Ring -3) */}
            <Box args={[1.8, 0.1, 1.8]} position={[0, 0.15, 0]}>
              <meshStandardMaterial color="#ff3131" emissive="#ff3131" emissiveIntensity={0.5} transparent opacity={0.8} wireframe />
            </Box>

            {/* Pins */}
            {[-0.8, -0.4, 0, 0.4, 0.8].map(x => 
              [-0.8, -0.4, 0, 0.4, 0.8].map(z => (
                <Cylinder key={`${x}-${z}`} args={[0.02, 0.02, 0.1, 8]} position={[x, -0.15, z]}>
                  <meshStandardMaterial color="#C5A059" metalness={1} />
                </Cylinder>
              ))
            )}
          </group>
        </Float>
      </Canvas>
    </div>
  );
}
