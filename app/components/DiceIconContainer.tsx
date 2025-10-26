"use client";

import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import DiceIcon3D from "./DiceIcon3D";

const DiceIconContainer = () => {
  return (
    <div className="w-12 h-12">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[8, 8, 5]} intensity={1} />
        <pointLight position={[-8, -8, -5]} intensity={0.5} />

        <Environment preset="studio" />

        <DiceIcon3D />
      </Canvas>
    </div>
  );
};

export default DiceIconContainer;
