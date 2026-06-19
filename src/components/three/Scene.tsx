import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { Suspense, type MutableRefObject } from "react";
import Helix from "./Helix";
import type { MousePosition } from "../../hooks/useMouse";

interface SceneProps {
  scrollRef: MutableRefObject<number>;
  mouseRef: MutableRefObject<MousePosition>;
}

const cameraSettings = { position: [0, 0, 8] as [number, number, number], fov: 42 };

const Scene = ({ scrollRef, mouseRef }: SceneProps): JSX.Element => {
  return (
    <Canvas camera={cameraSettings} dpr={[1, 2]}>
      <color attach="background" args={["#04120e"]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 5, 5]} intensity={1.1} color="#ffffff" />
      <pointLight position={[0, 0, 4]} intensity={8} distance={15} color="#2dd4bf" />

      <Suspense fallback={null}>
        {/* Environment kustom (tanpa file HDR eksternal) untuk pantulan lembut */}
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={1.8} color="#ffffff" scale={[10, 10, 1]} position={[0, 5, -8]} />
          <Lightformer form="circle" intensity={2} color="#5eead4" scale={[5, 5, 1]} position={[-6, 0, 4]} />
          <Lightformer form="rect" intensity={1.5} color="#22d3ee" scale={[6, 3, 1]} position={[6, 1, 3]} />
        </Environment>

        <Helix scrollRef={scrollRef} mouseRef={mouseRef} />

        {/* Bloom membuat untai DNA bercahaya — efek "memukau" */}
        <EffectComposer>
          <Bloom intensity={0.8} luminanceThreshold={0.2} luminanceSmoothing={0.9} mipmapBlur />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
};

export default Scene;
