import { ReactNode } from "react";

const pipeColor = "#9ba8b0";
const pipeMetalness = 0.85;
const pipeRoughness = 0.25;

const collarColor = "#5c6d75";
const collarMetalness = 0.9;
const collarRoughness = 0.15;
const collarDepth = 0.05;
const collarOuterOverhang = 0.02;
const collarInwardLip = 0.01;

const braceVisibleWidth = 0.001; 
const braceBodyThickness = 0.01;

interface FrameProps {
  ductWidth: number;
  ductHeight: number;
  overhang: number;
  depth: number;
  zPosition: number;
  inward?: number;
}

const Frame = ({
  ductWidth,
  ductHeight,
  overhang,
  depth,
  zPosition,
  inward = 0,
}: FrameProps): ReactNode => {
  const mat = (
    <meshStandardMaterial
      color={collarColor}
      metalness={collarMetalness}
      roughness={collarRoughness}
    />
  );
  const sideHeight = ductHeight - 2 * inward;
  return (
    <group position={[0, 0, zPosition ]}>
        {/* Top */}
      <mesh castShadow receiveShadow position={[0, ductHeight / 2 + overhang / 2, 0]}>
        <boxGeometry args={[ductWidth + 2 * overhang, overhang, depth]} />
        {mat}
      </mesh>
              <mesh castShadow receiveShadow position={[0, ductHeight / 2 - inward / 2, 0]}>
          <boxGeometry args={[ductWidth + 2 * overhang, inward, depth]} />
          {mat}
        </mesh>


    {/* Bottom */}
      <mesh castShadow receiveShadow position={[0, -(ductHeight / 2 + overhang / 2), 0]}>
        <boxGeometry args={[ductWidth + 2 * overhang, overhang, depth]} />
        {mat}
      </mesh>
              <mesh castShadow receiveShadow position={[0, -(ductHeight / 2 - inward / 2), 0]}>
          <boxGeometry args={[ductWidth + 2 * overhang, inward, depth]} />
          {mat}
        </mesh>



    {/* Left */}
      <mesh castShadow receiveShadow position={[-(ductWidth / 2 + overhang / 2), 0, 0]}>
        <boxGeometry args={[overhang, ductHeight, depth]} />
        {mat}
      </mesh>
              <mesh castShadow receiveShadow position={[-(ductWidth / 2 - inward / 2), 0, 0]}>
          <boxGeometry args={[inward, sideHeight, depth]} />
          {mat}
        </mesh>

      {/* Right */}
      <mesh castShadow receiveShadow position={[ductWidth / 2 + overhang / 2, 0, 0]}>
        <boxGeometry args={[overhang, ductHeight, depth]} />
        {mat}
      </mesh>
              <mesh castShadow receiveShadow position={[ductWidth / 2 - inward / 2, 0, 0]}>
          <boxGeometry args={[inward, sideHeight, depth]} />
          {mat}
        </mesh>
    </group>
  );
}

interface FaceBraceProps {
  spanWidth: number;
  sectionStart: number;
  sectionEnd: number;
  axis: "y" | "x";
}

const FaceBrace = ({
  spanWidth,
  sectionStart,
  sectionEnd,
  axis,
}: FaceBraceProps): ReactNode => {
  const sectionLength = sectionEnd - sectionStart;
  const sectionCenterZ = (sectionStart + sectionEnd) / 2;
  const diagonal = Math.sqrt(spanWidth ** 2 + sectionLength ** 2);
  const angle = Math.atan2(sectionLength, spanWidth);

  const material = (
    <meshStandardMaterial
      color={pipeColor}
      metalness={collarMetalness}
      roughness={collarRoughness}
    />
  );

  const boxArgs: [number, number, number] =
    axis === "y"
      ? [diagonal, braceBodyThickness, braceVisibleWidth]
      : [braceBodyThickness, diagonal, braceVisibleWidth];

  const rotPos: [number, number, number] = axis === "y" ? [0, angle, 0] : [angle, 0, 0];
  const rotNeg: [number, number, number] = axis === "y" ? [0, -angle, 0] : [-angle, 0, 0];

  return (
    <group position={[0, 0, sectionCenterZ]}>
      <mesh castShadow receiveShadow rotation={rotPos}>
        <boxGeometry args={boxArgs} />{material}
      </mesh>
      <mesh castShadow receiveShadow rotation={rotNeg}>
        <boxGeometry args={boxArgs} />{material}
      </mesh>
    </group>
  );
};

interface ModelProps {
  width?: number;
  height?: number;
  length?: number;
  wallThickness?: number;
}

export const Model = ({
  width = 1.2,
  height = 0.8,
  length = 4,
  wallThickness = 0.04,
}: ModelProps) => {
  const innerHeight = Math.max(height - 2 * wallThickness, 0.001);
  const halfLength = length / 2;

  const sectionCount = Math.max(1, Math.round(length / 2.4));
  const sectionLength = length / sectionCount;
  const sections: [number, number][] = Array.from(
    { length: sectionCount },
    (_, i) => [-halfLength + i * sectionLength, -halfLength + (i + 1) * sectionLength]
  );

  const material = (
    <meshStandardMaterial
      color={pipeColor}
      metalness={pipeMetalness}
      roughness={pipeRoughness}
    />
  );

  return (
    <group>
      {/*Top*/}
      <mesh castShadow receiveShadow position={[0, height / 2 - wallThickness / 2, 0]}>
        <boxGeometry args={[width, wallThickness, length]} />
        {material}
        {sections.map(([sectionStart, sectionEnd], i) => (
          <FaceBrace key={i} spanWidth={width} sectionStart={sectionStart} sectionEnd={sectionEnd} axis="y" />
        ))}
      </mesh>

      {/*Bottom*/}
      <mesh castShadow receiveShadow position={[0, -(height / 2 - wallThickness / 2), 0]}>
        <boxGeometry args={[width, wallThickness, length]} />
        {material}
        {sections.map(([sectionStart, sectionEnd], i) => (
          <FaceBrace key={i} spanWidth={width} sectionStart={sectionStart} sectionEnd={sectionEnd} axis="y" />
        ))}
      </mesh>

      {/*Left*/}
      <mesh castShadow receiveShadow position={[-(width / 2 - wallThickness / 2), 0, 0]}>
        <boxGeometry args={[wallThickness, innerHeight, length]} />
        {material}
        {sections.map(([sectionStart, sectionEnd], i) => (
          <FaceBrace key={i} spanWidth={innerHeight} sectionStart={sectionStart} sectionEnd={sectionEnd} axis="x" />
        ))}
      </mesh>

      {/*Right*/}
      <mesh castShadow receiveShadow position={[width / 2 - wallThickness / 2, 0, 0]}>
        <boxGeometry args={[wallThickness, innerHeight, length]} />
        {material}
        {sections.map(([sectionStart, sectionEnd], i) => (
          <FaceBrace key={i} spanWidth={innerHeight} sectionStart={sectionStart} sectionEnd={sectionEnd} axis="x" />
        ))}
      </mesh>

      {/* Collars */}
      <Frame ductWidth={width} ductHeight={height} overhang={collarOuterOverhang} depth={collarDepth} zPosition={halfLength - collarDepth / 2 + 0.01} inward={collarInwardLip} />
      <Frame ductWidth={width} ductHeight={height} overhang={collarOuterOverhang} depth={collarDepth} zPosition={-(halfLength - collarDepth / 2 + 0.01)} inward={collarInwardLip} />
    </group>
  );
}
