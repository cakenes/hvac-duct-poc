"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { useState } from "react";
import { ProceduralModel } from "./ProceduralModel";

export default function Scene() {
  const [width, setWidth] = useState(1.2);
  const [height, setHeight] = useState(0.8);
  const [length, setLength] = useState(4);
  const [wallThickness] = useState(0.04);
  const [autoRotate, setAutoRotate] = useState(true);

  const sliders = [
    { label: "Width",  value: width,         set: setWidth,         min: 0.5,  max: 4,    step: 0.01  },
    { label: "Height", value: height,        set: setHeight,        min: 0.5,  max: 4,    step: 0.01  },
    { label: "Length", value: length,        set: setLength,        min: 0.5,  max: 12,   step: 0.05  },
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
        <ProceduralModel width={width} height={height} length={length} wallThickness={wallThickness} />
        <Environment preset="city" />
        <OrbitControls autoRotate={autoRotate} autoRotateSpeed={1.0} target={[0, 0, 0]} />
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
            onClick={() => setAutoRotate((v) => !v)}
            className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${autoRotate ? "bg-white" : "bg-white/25"}`}
          >
            <div className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-gray-800 shadow transition-transform duration-200 ${autoRotate ? "translate-x-5" : "translate-x-0"}`} />
          </div>
        </label>
      </div>
    </div>
  );
}
