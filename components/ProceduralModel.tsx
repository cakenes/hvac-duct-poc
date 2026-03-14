import { ReactNode } from "react";

const PIPE_COLOR = "#9ba8b0";
const COLLAR_COLOR = "#5c6d75";
const PIPE_METALNESS = 0.85;
const PIPE_ROUGHNESS = 0.25;
const COLLAR_METALNESS = 0.9;
const COLLAR_ROUGHNESS = 0.15;

// Fixed world-unit constants — never scale with duct dimensions
const COLLAR_DEPTH = 0.05;    // length along Z of each end collar
const COLLAR_OVERHANG = 0.02; // how much the collar sticks out beyond the duct face
const COLLAR_INWARD = 0.05;   // how far the collar lip reaches into the hole
const XBRACE_STRIP = 0.018;   // width of each diagonal strip within the wall

interface Props {
  width?: number;
  height?: number;
  length?: number;
  wallThickness?: number;
}

/** Renders a fixed-size rectangular frame (4 strips) around a duct opening. */
function CollarFrame({
  w,
  h,
  overhang,
  depth,
  zPos,
  inward = 0,
}: {
  w: number;
  h: number;
  overhang: number;
  depth: number;
  zPos: number;
  inward?: number;
}): ReactNode {
  const mat = (
    <meshStandardMaterial
      color={COLLAR_COLOR}
      metalness={COLLAR_METALNESS}
      roughness={COLLAR_ROUGHNESS}
    />
  );
  // Inner flange strips span the full outer width/height so corners stay filled
  const innerSideH = h - 2 * inward;
  return (
    <group position={[0, 0, zPos]}>
      {/* top outer strip */}
      <mesh castShadow receiveShadow position={[0, h / 2 + overhang / 2, 0]}>
        <boxGeometry args={[w + 2 * overhang, overhang, depth]} />
        {mat}
      </mesh>
      {/* bottom outer strip */}
      <mesh castShadow receiveShadow position={[0, -(h / 2 + overhang / 2), 0]}>
        <boxGeometry args={[w + 2 * overhang, overhang, depth]} />
        {mat}
      </mesh>
      {/* left outer strip */}
      <mesh castShadow receiveShadow position={[-(w / 2 + overhang / 2), 0, 0]}>
        <boxGeometry args={[overhang, h, depth]} />
        {mat}
      </mesh>
      {/* right outer strip */}
      <mesh castShadow receiveShadow position={[w / 2 + overhang / 2, 0, 0]}>
        <boxGeometry args={[overhang, h, depth]} />
        {mat}
      </mesh>

      {/* top inward lip */}
      {inward > 0 && (
        <mesh castShadow receiveShadow position={[0, h / 2 - inward / 2, 0]}>
          <boxGeometry args={[w + 2 * overhang, inward, depth]} />
          {mat}
        </mesh>
      )}
      {/* bottom inward lip */}
      {inward > 0 && (
        <mesh castShadow receiveShadow position={[0, -(h / 2 - inward / 2), 0]}>
          <boxGeometry args={[w + 2 * overhang, inward, depth]} />
          {mat}
        </mesh>
      )}
      {/* left inward lip */}
      {inward > 0 && innerSideH > 0 && (
        <mesh castShadow receiveShadow position={[-(w / 2 - inward / 2), 0, 0]}>
          <boxGeometry args={[inward, innerSideH, depth]} />
          {mat}
        </mesh>
      )}
      {/* right inward lip */}
      {inward > 0 && innerSideH > 0 && (
        <mesh castShadow receiveShadow position={[w / 2 - inward / 2, 0, 0]}>
          <boxGeometry args={[inward, innerSideH, depth]} />
          {mat}
        </mesh>
      )}
    </group>
  );
}

/** X-shaped brace embedded flat inside each wall face for one pipe section. */
function WallXBrace({
  width,
  height,
  wallThickness,
  innerH,
  zA,
  zB,
}: {
  width: number;
  height: number;
  wallThickness: number;
  innerH: number;
  zA: number;
  zB: number;
}): ReactNode {
  const sLen = zB - zA;
  const midZ = (zA + zB) / 2;

  // Braces are slightly thicker than the wall so they clear both faces (no z-fighting)
  const braceThickness = wallThickness + 0.006;

  // Top/bottom: diagonal in XZ plane, thin in Y
  const diagXZ = Math.sqrt(width * width + sLen * sLen);
  const aXZ = Math.atan2(sLen, width);

  // Left/right: diagonal in YZ plane, thin in X
  const diagYZ = Math.sqrt(innerH * innerH + sLen * sLen);
  const aYZ = Math.atan2(sLen, innerH);

  const topY   =  height / 2 - wallThickness / 2;
  const leftX  = -(width  / 2 - wallThickness / 2);

  const mat = (
    <meshStandardMaterial
      color={PIPE_COLOR}
      metalness={COLLAR_METALNESS}
      roughness={COLLAR_ROUGHNESS}
    />
  );

  return (
    <group position={[0, 0, midZ]}>
      {/* ── top wall X ── */}
      <mesh castShadow receiveShadow position={[0,  topY, 0]} rotation={[0,  aXZ, 0]}>
        <boxGeometry args={[diagXZ, braceThickness, XBRACE_STRIP]} />{mat}
      </mesh>
      <mesh castShadow receiveShadow position={[0,  topY, 0]} rotation={[0, -aXZ, 0]}>
        <boxGeometry args={[diagXZ, braceThickness, XBRACE_STRIP]} />{mat}
      </mesh>
      {/* ── bottom wall X ── */}
      <mesh castShadow receiveShadow position={[0, -topY, 0]} rotation={[0,  aXZ, 0]}>
        <boxGeometry args={[diagXZ, braceThickness, XBRACE_STRIP]} />{mat}
      </mesh>
      <mesh castShadow receiveShadow position={[0, -topY, 0]} rotation={[0, -aXZ, 0]}>
        <boxGeometry args={[diagXZ, braceThickness, XBRACE_STRIP]} />{mat}
      </mesh>
      {/* ── left wall X ── */}
      <mesh castShadow receiveShadow position={[leftX, 0, 0]} rotation={[ aYZ, 0, 0]}>
        <boxGeometry args={[braceThickness, diagYZ, XBRACE_STRIP]} />{mat}
      </mesh>
      <mesh castShadow receiveShadow position={[leftX, 0, 0]} rotation={[-aYZ, 0, 0]}>
        <boxGeometry args={[braceThickness, diagYZ, XBRACE_STRIP]} />{mat}
      </mesh>
      {/* ── right wall X ── */}
      <mesh castShadow receiveShadow position={[-leftX, 0, 0]} rotation={[ aYZ, 0, 0]}>
        <boxGeometry args={[braceThickness, diagYZ, XBRACE_STRIP]} />{mat}
      </mesh>
      <mesh castShadow receiveShadow position={[-leftX, 0, 0]} rotation={[-aYZ, 0, 0]}>
        <boxGeometry args={[braceThickness, diagYZ, XBRACE_STRIP]} />{mat}
      </mesh>
    </group>
  );
}

/**
 * Hollow square-section HVAC duct built from primitives.
 * - 4 wall panels form the duct body (open at both ends).
 * - End collar frames have fixed world-unit depth/overhang.
 * - Seam bands spaced evenly along the length, also fixed world-unit width.
 */
export function ProceduralModel({
  width = 1.2,
  height = 0.8,
  length = 4,
  wallThickness = 0.04,
}: Props) {
  const innerW = Math.max(width - 2 * wallThickness, 0.001);
  const innerH = Math.max(height - 2 * wallThickness, 0.001);
  const halfL = length / 2;

  // Divide pipe into N sections; each section gets an X on every wall face
  const numSections = Math.max(1, Math.round(length / 2.4));
  const sectionLen = length / numSections;
  const sections: [number, number][] = Array.from(
    { length: numSections },
    (_, i) => [-halfL + i * sectionLen, -halfL + (i + 1) * sectionLen]
  );

  const pipeMat = (
    <meshStandardMaterial
      color={PIPE_COLOR}
      metalness={PIPE_METALNESS}
      roughness={PIPE_ROUGHNESS}
    />
  );

  return (
    <group>
      {/* ── Top wall ── */}
      <mesh castShadow receiveShadow position={[0, height / 2 - wallThickness / 2, 0]}>
        <boxGeometry args={[width, wallThickness, length]} />
        {pipeMat}
      </mesh>

      {/* ── Bottom wall ── */}
      <mesh castShadow receiveShadow position={[0, -(height / 2 - wallThickness / 2), 0]}>
        <boxGeometry args={[width, wallThickness, length]} />
        {pipeMat}
      </mesh>

      {/* ── Left wall ── */}
      <mesh castShadow receiveShadow position={[-(width / 2 - wallThickness / 2), 0, 0]}>
        <boxGeometry args={[wallThickness, innerH, length]} />
        {pipeMat}
      </mesh>

      {/* ── Right wall ── */}
      <mesh castShadow receiveShadow position={[width / 2 - wallThickness / 2, 0, 0]}>
        <boxGeometry args={[wallThickness, innerH, length]} />
        {pipeMat}
      </mesh>

      {/* ── End collar frames (fixed-size) ── */}
      <CollarFrame w={width} h={height} overhang={COLLAR_OVERHANG} depth={COLLAR_DEPTH} zPos={halfL - COLLAR_DEPTH / 2 + 0.01} inward={COLLAR_INWARD} />
      <CollarFrame w={width} h={height} overhang={COLLAR_OVERHANG} depth={COLLAR_DEPTH} zPos={-(halfL - COLLAR_DEPTH / 2 + 0.01)} inward={COLLAR_INWARD} />

      {/* ── X braces flat in wall faces (one per section) ── */}
      {sections.map(([zA, zB], i) => (
        <WallXBrace
          key={i}
          width={width}
          height={height}
          wallThickness={wallThickness}
          innerH={innerH}
          zA={zA}
          zB={zB}
        />
      ))}
    </group>
  );
}
