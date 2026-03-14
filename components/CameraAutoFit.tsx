"use client";

import { FC, useEffect } from "react";
import { useThree } from "@react-three/fiber";

interface CameraAutoFitProps {
  width: number;
  height: number;
  length: number;
}

const CameraAutoFit: FC<CameraAutoFitProps> = ({ width, height, length }) => {
  const { camera } = useThree();

  useEffect(() => {
    const r = Math.sqrt((width / 2) ** 2 + (height / 2) ** 2 + (length / 2) ** 2);
    const minDist = (r / Math.tan((50 * Math.PI) / 360)) * 1.3;
    if (camera.position.length() < minDist) {
      camera.position.setLength(minDist);
    }
  }, [width, height, length, camera]);

  return null;
};

export default CameraAutoFit;
