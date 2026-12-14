import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Stars } from '@react-three/drei';

function Orb() {
  const orb = useRef();
  const ringA = useRef();
  const ringB = useRef();

  useFrame((state, delta) => {
    if (orb.current) {
      orb.current.rotation.y += delta * 0.18;
      orb.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.16;
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.12;
    if (ringB.current) ringB.current.rotation.x -= delta * 0.09;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.16} floatIntensity={0.42}>
      <group>
        <mesh ref={orb}>
          <icosahedronGeometry args={[1.45, 5]} />
          <MeshDistortMaterial
            color="#a98bff"
            roughness={0.16}
            metalness={0.55}
            distort={0.36}
            speed={1.7}
            emissive="#5522a8"
            emissiveIntensity={0.62}
          />
        </mesh>
        <mesh ref={ringA} rotation={[1.1, 0.4, 0.3]}>
          <torusGeometry args={[2.03, 0.012, 16, 180]} />
          <meshBasicMaterial color="#d0b8ff" transparent opacity={0.72} />
        </mesh>
        <mesh ref={ringB} rotation={[0.2, 1.15, 0.9]}>
          <torusGeometry args={[2.27, 0.008, 12, 180]} />
          <meshBasicMaterial color="#6e56d9" transparent opacity={0.6} />
        </mesh>
        <pointLight color="#9a6cff" intensity={18} distance={5} />
      </group>
    </Float>
  );
}

export default function SoundOrb() {
  return (
    <div className="orb-canvas" aria-label="Animated three-dimensional sound orb">
      <Canvas camera={{ position: [0, 0, 6.3], fov: 42 }} dpr={[1, 1.6]}>
        <ambientLight intensity={0.7} />
        <pointLight position={[3, 2, 3]} intensity={12} color="#f4d9ff" />
        <pointLight position={[-3, -2, 2]} intensity={10} color="#7554ff" />
        <Stars radius={70} depth={35} count={500} factor={2.8} fade speed={0.35} />
        <Orb />
      </Canvas>
    </div>
  );
}
