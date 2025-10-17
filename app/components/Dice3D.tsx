"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Box } from "@react-three/drei";
import * as THREE from "three";
import { ReactElement } from "react";

interface Dice3DProps {
  value: number;
  isHeld: boolean;
  isRolling: boolean;
  position: [number, number, number];
}

const Dice3D = ({ value, isHeld, isRolling, position }: Dice3DProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const targetQuatRef = useRef<THREE.Quaternion>(new THREE.Quaternion());
  const angularVelocityRef = useRef<THREE.Vector3>(new THREE.Vector3());
  const prevIsRollingRef = useRef<boolean>(false);

  // Define dot patterns for each face value (1-6)
  const dotPatterns: number[][][] = [
    [], // 0 (not used)
    [[0, 0, 0]], // 1
    [
      [-0.2, -0.2, 0],
      [0.2, 0.2, 0],
    ], // 2
    [
      [-0.2, -0.2, 0],
      [0, 0, 0],
      [0.2, 0.2, 0],
    ], // 3
    [
      [-0.2, -0.2, 0],
      [0.2, -0.2, 0],
      [-0.2, 0.2, 0],
      [0.2, 0.2, 0],
    ], // 4
    [
      [-0.2, -0.2, 0],
      [0.2, -0.2, 0],
      [0, 0, 0],
      [-0.2, 0.2, 0],
      [0.2, 0.2, 0],
    ], // 5
    [
      [-0.2, -0.2, 0],
      [0.2, -0.2, 0],
      [-0.2, 0, 0],
      [0.2, 0, 0],
      [-0.2, 0.2, 0],
      [0.2, 0.2, 0],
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
              position={[dot[0], dot[1], 0.51]}
            >
              <sphereGeometry args={[0.08, 8, 8]} />
              <meshStandardMaterial color="#1a1a1a" />
            </mesh>
          ))}
        </group>
      );
    });

    return faces;
  }, []);

  // Helper to compute target quaternion for a given face value
  const computeTargetQuaternion = (val: number): THREE.Quaternion => {
    const eulerMap: { [key: number]: [number, number, number] } = {
      1: [0, 0, 0], // front
      2: [0, Math.PI / 2, 0], // right
      3: [-Math.PI / 2, 0, 0], // top
      4: [Math.PI / 2, 0, 0], // bottom
      5: [0, -Math.PI / 2, 0], // left
      6: [0, Math.PI, 0], // back
    };
    const [x, y, z] = eulerMap[val] || [0, 0, 0];
    const q = new THREE.Quaternion();
    q.setFromEuler(new THREE.Euler(x, y, z));
    return q;
  };

  // Update target quaternion when value changes and dice is not rolling
  useEffect(() => {
    if (!isRolling) {
      targetQuatRef.current.copy(computeTargetQuaternion(value));
    }
  }, [value, isRolling]);

  // Animation for rolling and settling using quaternions
  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    // Clamp delta to keep animation stable if the tab was unfocused
    const deltaTime = Math.min(delta, 0.05);

    // Detect rolling state change
    const justStartedRolling = isRolling && !prevIsRollingRef.current;

    if (justStartedRolling && !isHeld) {
      // Initialize spin when rolling starts
      angularVelocityRef.current.set(
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10
      );
      // Add immediate rotation
      const axis0 = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.5,
        Math.random() - 0.5
      ).normalize();
      const angle0 = Math.random() * 0.6;
      const dq0 = new THREE.Quaternion().setFromAxisAngle(axis0, angle0);
      group.quaternion.multiply(dq0).normalize();
    }

    prevIsRollingRef.current = isRolling;

    if (isRolling && !isHeld) {
      // Continue spinning during roll
      const w = angularVelocityRef.current;

      // Reinvigorate if damped too much
      if (w.length() < 3) {
        const boost = new THREE.Vector3(
          Math.random() - 0.5,
          Math.random() - 0.5,
          Math.random() - 0.5
        ).multiplyScalar(5);
        w.add(boost);
      }

      // Add jitter for natural motion
      const jitter = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.5,
        Math.random() - 0.5
      ).multiplyScalar(8 * deltaTime);
      w.add(jitter);

      // Clamp speed
      const maxSpin = 14;
      if (w.length() > maxSpin) {
        w.setLength(maxSpin);
      }

      // Apply rotation
      const speed = w.length();
      if (speed > 0.0001) {
        const axis = w.clone().normalize();
        const angle = Math.min(speed * deltaTime, 0.25);
        const dq = new THREE.Quaternion().setFromAxisAngle(axis, angle);
        group.quaternion.multiply(dq).normalize();
        // Light damping
        angularVelocityRef.current.multiplyScalar(0.995);
      }
    } else {
      // Settle to target orientation
      const q = group.quaternion;
      q.slerp(targetQuatRef.current, 0.2);
      if (q.angleTo(targetQuatRef.current) < 0.01) {
        q.copy(targetQuatRef.current);
      }
      angularVelocityRef.current.set(0, 0, 0);
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Main dice cube */}
      <Box ref={meshRef} args={[1, 1, 1]}>
        <meshStandardMaterial
          color={isHeld ? "#3b82f6" : "#f3f4f6"}
          metalness={0.1}
          roughness={0.2}
        />
      </Box>

      {/* All dice faces with numbers */}
      <group>{diceFaces}</group>
    </group>
  );
};

export default Dice3D;
