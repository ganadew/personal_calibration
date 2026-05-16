'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Text, Float } from '@react-three/drei';
import { useGame, Decoration } from './GameProvider';
import { useDwellContext } from './DwellProvider';
import { useState, useRef } from 'react';
import * as THREE from 'three';

export const TartScene = () => {
  const { selectedTool } = useGame();
  
  return (
    <div className="w-full h-full absolute inset-0 bg-gradient-to-br from-[#fdfbf7] to-[#f4e8d1]">
      <Canvas camera={{ position: [0, 8, 12], fov: 40 }} shadows>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 10, 5]} intensity={1.5} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0001} />
        <Environment preset="city" />
        
        <TartGroup />
        
        <ContactShadows position={[0, -0.05, 0]} opacity={0.6} scale={20} blur={2.5} far={4} color="#8a735b" />
        <OrbitControls 
          enablePan={false} 
          minPolarAngle={Math.PI / 6} 
          maxPolarAngle={Math.PI / 2.2} 
          minDistance={8} 
          maxDistance={18} 
          autoRotate={!selectedTool}
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
};

const TartGroup = () => {
  const { selectedTool, addDecoration, gameState } = useGame();
  const { startDwell, cancelDwell } = useDwellContext();
  const groupRef = useRef<THREE.Group>(null);

  const pointRef = useRef<THREE.Vector3 | null>(null);

  const handlePointerMove = (e: any) => {
    e.stopPropagation();
    pointRef.current = e.point;
  };

  const handlePointerOver = (e: any) => {
    e.stopPropagation();
    pointRef.current = e.point;
    if (selectedTool && gameState !== 'COMPLETE') {
      startDwell(() => {
        const point = pointRef.current;
        if (!point) return;
        
        let layer: 'base' | 'cream' | 'top' = 'base';
        let yOffset = 0.55; // Base filling height
        let position: [number, number, number] = [point.x, yOffset, point.z];
        
        if (selectedTool.startsWith('cream')) {
          yOffset = 0.55;
          layer = 'cream';
          // Snap to outer edge (radius ~ 3.6)
          const angle = Math.atan2(point.z, point.x);
          const radius = 3.6;
          position = [Math.cos(angle) * radius, yOffset, Math.sin(angle) * radius];
        } else if (selectedTool === 'plate') {
          yOffset = 0.6;
          layer = 'top';
          position = [0, yOffset, 0]; // Plate always in center
        } else {
          yOffset = 0.55; // Fruit on base
          // Keep within inner radius
          const dist = Math.sqrt(point.x * point.x + point.z * point.z);
          if (dist > 3.2) {
             const angle = Math.atan2(point.z, point.x);
             position = [Math.cos(angle) * 3.2, yOffset, Math.sin(angle) * 3.2];
          }
        }

        addDecoration({
          type: selectedTool,
          position,
          rotation: [0, Math.random() * Math.PI * 2, 0],
          scale: 1,
          layer
        });
      });
    }
  };

  const handlePointerOut = () => {
    pointRef.current = null;
    cancelDwell();
  };

  return (
    <group ref={groupRef}>
      <group onPointerOver={handlePointerOver} onPointerMove={handlePointerMove} onPointerOut={handlePointerOut}>
        {/* Crust Base */}
        <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[4.2, 3.8, 0.5, 64]} />
          <meshPhysicalMaterial color="#e6b981" roughness={0.8} clearcoat={0.1} />
        </mesh>
        {/* Crust Edge (Fluted) */}
        <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
          <torusGeometry args={[4.1, 0.25, 32, 64]} />
          <meshPhysicalMaterial color="#d4a373" roughness={0.9} />
        </mesh>
        {/* Filling */}
        <mesh position={[0, 0.5, 0]} receiveShadow>
          <cylinderGeometry args={[4.0, 4.0, 0.1, 64]} />
          <meshPhysicalMaterial color="#fff3b0" roughness={0.4} clearcoat={0.5} />
        </mesh>
        {/* Invisible placement plane slightly above filling */}
        <mesh position={[0, 0.55, 0]} visible={false}>
          <cylinderGeometry args={[4.0, 4.0, 0.01, 64]} />
          <meshBasicMaterial color="red" />
        </mesh>
      </group>
      <Decorations />
    </group>
  );
};

const Decorations = () => {
  const { decorations } = useGame();
  return (
    <group>
      {decorations.map((dec) => (
        <DecorationItem key={dec.id} dec={dec} />
      ))}
    </group>
  );
};

const DecorationItem = ({ dec }: { dec: Decoration }) => {
  const { selectedTool, addDecoration, plateText, gameState } = useGame();
  const { startDwell, cancelDwell } = useDwellContext();

  // Allow placing fruits on top of cream
  const handlePointerOver = (e: any) => {
    e.stopPropagation();
    if (gameState === 'COMPLETE') return;
    
    if (dec.type?.startsWith('cream') && selectedTool && !selectedTool.startsWith('cream') && selectedTool !== 'plate') {
      startDwell(() => {
        addDecoration({
          type: selectedTool,
          position: [dec.position[0], dec.position[1] + 0.6, dec.position[2]],
          rotation: [0, Math.random() * Math.PI * 2, 0],
          scale: 1,
          layer: 'top'
        });
      });
    }
  };

  const handlePointerOut = () => {
    cancelDwell();
  };

  if (dec.type === 'strawberry') {
    return (
      <group position={dec.position} rotation={dec.rotation} scale={dec.scale} onPointerOver={handlePointerOver} onPointerOut={handlePointerOut}>
        <Float speed={2} rotationIntensity={0.1} floatIntensity={0.1}>
          <group rotation={[Math.PI, 0, 0]} position={[0, 0.4, 0]}>
            <mesh position={[0, -0.15, 0]} castShadow>
              <coneGeometry args={[0.35, 0.6, 32]} />
              <meshPhysicalMaterial color="#d90429" roughness={0.1} clearcoat={1} />
            </mesh>
            <mesh position={[0, 0.15, 0]} castShadow>
              <sphereGeometry args={[0.35, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshPhysicalMaterial color="#d90429" roughness={0.1} clearcoat={1} />
            </mesh>
            {/* Leaves */}
            <mesh position={[0, 0.2, 0]} rotation={[Math.PI, 0, 0]}>
              <cylinderGeometry args={[0.25, 0, 0.05, 7]} />
              <meshPhysicalMaterial color="#2b9348" roughness={0.6} />
            </mesh>
          </group>
        </Float>
      </group>
    );
  }
  
  if (dec.type === 'blueberry') {
    return (
      <group position={dec.position} rotation={dec.rotation} scale={dec.scale} onPointerOver={handlePointerOver} onPointerOut={handlePointerOut}>
        <Float speed={2} rotationIntensity={0.1} floatIntensity={0.1}>
          <mesh position={[0, 0.25, 0]} castShadow>
            <sphereGeometry args={[0.25, 32, 32]} />
            <meshPhysicalMaterial color="#1d3557" roughness={0.1} metalness={0.1} clearcoat={0.8} />
            {/* Star top */}
            <mesh position={[0, 0.23, 0]}>
              <cylinderGeometry args={[0.08, 0.02, 0.05, 5]} />
              <meshPhysicalMaterial color="#14213d" roughness={0.8} />
            </mesh>
          </mesh>
        </Float>
      </group>
    );
  }

  if (dec.type === 'grape') {
    return (
      <group position={dec.position} rotation={dec.rotation} scale={dec.scale} onPointerOver={handlePointerOver} onPointerOut={handlePointerOut}>
        <Float speed={2} rotationIntensity={0.1} floatIntensity={0.1}>
          <mesh position={[0, 0.3, 0]} castShadow>
            <sphereGeometry args={[0.3, 32, 32]} />
            <meshPhysicalMaterial color="#a8dadc" roughness={0.1} transmission={0.2} thickness={0.5} clearcoat={1} />
          </mesh>
        </Float>
      </group>
    );
  }

  if (dec.type?.startsWith('cream')) {
    const colors = {
      'cream-choco': '#4a3018',
      'cream-blue': '#a2d2ff',
      'cream-vanilla': '#fffdf7',
      'cream-straw': '#ffb5a7'
    };
    const color = colors[dec.type as keyof typeof colors];
    return (
      <group position={dec.position} rotation={dec.rotation} scale={dec.scale} onPointerOver={handlePointerOver} onPointerOut={handlePointerOut}>
        <mesh position={[0, 0.15, 0]} castShadow>
          <sphereGeometry args={[0.4, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={0.2} />
        </mesh>
        <mesh position={[0, 0.35, 0]} castShadow>
          <sphereGeometry args={[0.3, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={0.2} />
        </mesh>
        <mesh position={[0, 0.5, 0]} castShadow>
          <sphereGeometry args={[0.2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={0.2} />
        </mesh>
        <mesh position={[0, 0.65, 0]} castShadow>
          <coneGeometry args={[0.2, 0.3, 32]} />
          <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={0.2} />
        </mesh>
      </group>
    );
  }

  if (dec.type === 'plate') {
    return (
      <group position={[dec.position[0], dec.position[1] + 0.1, dec.position[2]]} rotation={[-Math.PI / 8, 0, 0]} scale={dec.scale}>
        <mesh castShadow>
          <boxGeometry args={[3.0, 1.5, 0.1]} />
          <meshPhysicalMaterial color="#3e2723" roughness={0.3} metalness={0.1} clearcoat={0.5} />
        </mesh>
        <Text
          position={[0, 0, 0.06]}
          fontSize={0.3}
          color="#ffd700"
          anchorX="center"
          anchorY="middle"
          maxWidth={2.8}
          textAlign="center"
        >
          {plateText || "Happy Birthday!"}
        </Text>
      </group>
    );
  }

  return null;
};
