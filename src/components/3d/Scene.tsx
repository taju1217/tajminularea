import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';

function HologramShape() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.1;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2, 0]} />
        <meshBasicMaterial 
          color="#00f0ff" 
          wireframe 
          transparent 
          opacity={0.15} 
        />
      </mesh>
    </Float>
  );
}

function GlowingOrbs() {
  return (
    <>
      <Float speed={2} floatIntensity={3} position={[-4, 2, -5]}>
        <mesh>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshBasicMaterial color="#b05cff" transparent opacity={0.8} />
          <pointLight color="#b05cff" intensity={5} distance={10} />
        </mesh>
      </Float>
      <Float speed={1.5} floatIntensity={2} position={[5, -2, -3]}>
        <mesh>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.8} />
          <pointLight color="#00f0ff" intensity={5} distance={10} />
        </mesh>
      </Float>
    </>
  );
}

export function Scene() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-60">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <color attach="background" args={['#030303']} />
        
        <ambientLight intensity={0.2} />
        
        <HologramShape />
        <GlowingOrbs />
        
        <Sparkles 
          count={100} 
          scale={15} 
          size={2} 
          speed={0.4} 
          opacity={0.2} 
          color="#ffffff" 
        />
        <Stars 
          radius={50} 
          depth={50} 
          count={2000} 
          factor={2} 
          saturation={0} 
          fade 
          speed={1} 
        />
      </Canvas>
    </div>
  );
}
