import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

const RotationCube = () => {
  const meshRef = useRef();
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
    }
  });
  return (
    <mesh ref={meshRef}>
      <cylinderGeometry args={[1, 1, 2, 32]} />
      <meshStandardMaterial color="#64eded" />
    </mesh>
  );
};

const App = () => {
  return(
    <Canvas id="canvas" style={{width: '100vw', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
  <OrbitControls enableZoom={true} enablePan={true} enableRotate={true} />
  <ambientLight intensity={0.5} />
  <directionalLight color="#9cdba6" intensity={1} position={[1, 1, 1]} />
  <color attach="background" args={["#F0F0F0"]} />
  <RotationCube />
    </Canvas>
  )
}

export default App;