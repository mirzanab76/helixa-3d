import { useRef, useMemo, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import type { MousePosition } from "../../hooks/useMouse";

interface HelixProps {
  scrollRef: MutableRefObject<number>;
  mouseRef: MutableRefObject<MousePosition>;
}

const STEPS = 22;
const RADIUS = 1.05;
const SPACING = 0.28;
const ANGLE_STEP = 0.55;

const Helix = ({ scrollRef, mouseRef }: HelixProps): JSX.Element => {
  const groupRef = useRef<THREE.Group>(null!);

  const rungs = useMemo(() => {
    return Array.from({ length: STEPS }, (_unused, i) => {
      const y = (i - (STEPS - 1) / 2) * SPACING;
      const angle = i * ANGLE_STEP;
      const isCyan = i % 2 === 0;
      return { key: i, y, angle, color: isCyan ? "#22d3ee" : "#a7f3d0" };
    });
  }, []);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const s = THREE.MathUtils.clamp(scrollRef.current, 0, 1);
    const { x: mx, y: my } = mouseRef.current;
    const influence = 1 - s * 0.5;

    // Putaran otomatis lambat + parallax kursor (di-damp = halus, tanpa hentakan)
    const targetRotY = state.clock.elapsedTime * 0.16 + mx * 0.3 * influence;
    const targetRotX = my * 0.15 * influence;
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetRotY, 2, delta);
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetRotX, 2, delta);

    // Membesar perlahan saat scroll menuju Showcase
    const targetScale = THREE.MathUtils.lerp(0.85, 1.0, s);
    const nextScale = THREE.MathUtils.damp(group.scale.x, targetScale, 2, delta);
    group.scale.setScalar(nextScale);
  });

  return (
    <group ref={groupRef} scale={0.85}>
      <Float speed={1} rotationIntensity={0.06} floatIntensity={0.25}>
        {rungs.map((r) => (
          <group key={r.key} position={[0, r.y, 0]} rotation={[0, r.angle, 0]}>
            {/* Untai A */}
            <mesh position={[RADIUS, 0, 0]}>
              <sphereGeometry args={[0.16, 24, 24]} />
              <meshStandardMaterial color="#5eead4" emissive="#2dd4bf" emissiveIntensity={0.5} roughness={0.3} metalness={0.1} />
            </mesh>
            {/* Untai B */}
            <mesh position={[-RADIUS, 0, 0]}>
              <sphereGeometry args={[0.16, 24, 24]} />
              <meshStandardMaterial color="#5eead4" emissive="#2dd4bf" emissiveIntensity={0.5} roughness={0.3} metalness={0.1} />
            </mesh>
            {/* Pasangan basa (rung) */}
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.035, 0.035, RADIUS * 2, 12]} />
              <meshStandardMaterial color={r.color} emissive={r.color} emissiveIntensity={0.6} roughness={0.4} />
            </mesh>
          </group>
        ))}
      </Float>
    </group>
  );
};

export default Helix;
