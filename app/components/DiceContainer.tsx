"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import Dice3D from "./Dice3D";

interface DiceContainerProps {
  diceValues: number[];
  heldFlags: boolean[];
  isRolling: boolean;
}

const DiceContainer = ({
  diceValues,
  heldFlags,
  isRolling,
}: DiceContainerProps) => {
  return (
    <div className="w-full h-64 bg-base-200 rounded-lg overflow-hidden">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} />

        <Environment preset="studio" />

        {/* Render 5 dice in a row */}
        {diceValues.map((value, index) => (
          <Dice3D
            key={index}
            value={value}
            isHeld={heldFlags[index]}
            isRolling={isRolling}
            position={[index * 2.5 - 5, 0, 0]}
          />
        ))}

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableRotate={true}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
};

export default DiceContainer;
