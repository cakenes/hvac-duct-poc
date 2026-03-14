"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { FC, useEffect, useState } from "react";
import { Model } from "./Model";
import CameraAutoFit from "./CameraAutoFit";

export interface ModelValues {
  width: number;
  height: number;
  length: number;
}

interface SceneProps {
  width?: number;
  height?: number;
  length?: number;
  autorotate?: boolean;
  onChange?: (values: ModelValues) => void;
}

export  const Scene: FC<SceneProps> = ({ width = 1.2, height = 0.8, length = 4, autorotate = true, onChange }) => {
  const [modelWidth, setModelWidth] = useState<number>(width);
  const [modelHeight, setModelHeight] = useState<number>(height);
  const [modelLength, setModelLength] = useState<number>(length);
  const [modelRotate, setModelRotate] = useState<boolean>(autorotate);

  useEffect(() => {
    onChange?.({ width: modelWidth, height: modelHeight, length: modelLength });
  }, [modelWidth, modelHeight, modelLength, onChange]);

  const wallThickness = 0.001;
  const sliders = [
    { label: "Width",  value: modelWidth,  set: setModelWidth,  min: 0.5,   max: 4,   step: 0.01  },
    { label: "Height", value: modelHeight, set: setModelHeight, min: 0.5,   max: 4,   step: 0.01  },
    { label: "Length", value: modelLength, set: setModelLength, min: 0.5,   max: 12,  step: 0.05  },
  ];

  return (
    <div className="h-screen w-full bg-white relative">
      <Canvas camera={{ position: [0, 3, 10], fov: 50 }}>
        <ambientLight intensity={Math.PI / 2} />
        <spotLight
          position={[10, 10, 10]}
          angle={0.15}
          penumbra={1}
          decay={0}
          intensity={Math.PI}
        />
        <pointLight position={[-10, -10, -10]} decay={0} intensity={Math.PI} />
        <Model width={modelWidth} height={modelHeight} length={modelLength} wallThickness={wallThickness} />
        <CameraAutoFit width={modelWidth} height={modelHeight} length={modelLength} />
        <Environment preset="city" />
        <OrbitControls
          autoRotate={modelRotate}
          autoRotateSpeed={0.2}
          target={[0, 0, 0]}
          enablePan={false}
        />
      </Canvas>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/60 text-white rounded-xl px-6 py-4 flex flex-col gap-3 backdrop-blur-sm">
        {sliders.map(({ label, value, set, min, max, step }) => (
          <div key={label} className="flex items-center gap-4">
            <span className="text-sm font-medium w-12">{label}</span>
            <input
              type="range"
              min={min}
              max={max}
              step={step}
              value={value}
              onChange={(e) => set(parseFloat(e.target.value))}
              className="w-48 accent-white"
            />
            <span className="text-sm w-14 text-right">{value.toFixed(3)}</span>
          </div>
        ))}
        <hr className="border-white/30" />
        <label className="flex items-center justify-between gap-8 cursor-pointer select-none text-sm font-medium">
          <span>Auto-rotate</span>
          <div
            onClick={() => setModelRotate((v) => !v)}
            className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${modelRotate ? "bg-white" : "bg-white/25"}`}
          >
            <div className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-gray-800 shadow transition-transform duration-200 ${modelRotate ? "translate-x-5" : "translate-x-0"}`} />
          </div>
        </label>
      </div>
    </div>
  );
}
