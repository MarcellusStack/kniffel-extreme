"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Box } from "@react-three/drei";
import * as THREE from "three";
import { ReactElement } from "react";

const DiceIcon3D = () => {
  const groupRef = useRef<THREE.Group>(null);
  const angularVelocityRef = useRef<THREE.Vector3>(new THREE.Vector3());

  // Define dot patterns for each face value (1-6) - scaled for larger dice
  const dotPatterns: number[][][] = [
    [], // 0 (not used)
    [[0, 0, 0]], // 1
    [
      [-0.3, -0.3, 0],
      [0.3, 0.3, 0],
    ], // 2
    [
      [-0.3, -0.3, 0],
      [0, 0, 0],
      [0.3, 0.3, 0],
    ], // 3
    [
      [-0.3, -0.3, 0],
      [0.3, -0.3, 0],
      [-0.3, 0.3, 0],
      [0.3, 0.3, 0],
    ], // 4
    [
      [-0.3, -0.3, 0],
      [0.3, -0.3, 0],
      [0, 0, 0],
      [-0.3, 0.3, 0],
      [0.3, 0.3, 0],
    ], // 5
    [
      [-0.3, -0.3, 0],
      [0.3, -0.3, 0],
      [-0.3, 0, 0],
      [0.3, 0, 0],
      [-0.3, 0.3, 0],
      [0.3, 0.3, 0],
    ], // 6
  ];

  // Create all 6 faces with their respective numbers
  const diceFaces = useMemo(() => {
    const faces: ReactElement[] = [];

    // Face rotations for each side of the cube
    const faceRotations: [number, number, number][] = [
      [0, 0, 0], // front (1)
      [0, Math.PI, 0], // back (6)
      [0, Math.PI / 2, 0], // right (2)
      [0, -Math.PI / 2, 0], // left (5)
      [-Math.PI / 2, 0, 0], // top (3)
      [Math.PI / 2, 0, 0], // bottom (4)
    ];

    // Face values (opposite faces add up to 7)
    const faceValues = [1, 6, 2, 5, 3, 4];

    faceRotations.forEach((rotation, faceIndex) => {
      const faceValue = faceValues[faceIndex];
      const dots = dotPatterns[faceValue] || [];

      faces.push(
        <group key={`face-${faceIndex}`} rotation={rotation as any}>
          {dots.map((dot, dotIndex) => (
            <mesh
              key={`dot-${faceIndex}-${dotIndex}`}
              position={[dot[0], dot[1], 0.76]}
            >
              <sphereGeometry args={[0.12, 8, 8]} />
              <meshStandardMaterial color="#1a1a1a" />
            </mesh>
          ))}
        </group>
      );
    });

    return faces;
  }, []);

  // Start continuous rotation every 5 seconds
  useEffect(() => {
    const startRotation = () => {
      // Add some random spin for variety
      angularVelocityRef.current.set(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8
      );
    };

    // Start immediately
    startRotation();

    // Set up interval for every 5 seconds
    const interval = setInterval(startRotation, 5000);

    return () => clearInterval(interval);
  }, []);

  // Animation loop
  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    // Clamp delta to keep animation stable
    const deltaTime = Math.min(delta, 0.05);

    // Apply rotation
    const w = angularVelocityRef.current;
    const speed = w.length();

    if (speed > 0.0001) {
      const axis = w.clone().normalize();
      const angle = Math.min(speed * deltaTime, 0.25);
      const dq = new THREE.Quaternion().setFromAxisAngle(axis, angle);
      group.quaternion.multiply(dq).normalize();

      // Light damping to slow down over time
      angularVelocityRef.current.multiplyScalar(0.98);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main dice cube - bigger like landing page */}
      <Box args={[1.5, 1.5, 1.5]}>
        <meshStandardMaterial color="#f3f4f6" metalness={0.1} roughness={0.2} />
      </Box>

      {/* All dice faces with numbers */}
      <group>{diceFaces}</group>
    </group>
  );
};

export default DiceIcon3D;
