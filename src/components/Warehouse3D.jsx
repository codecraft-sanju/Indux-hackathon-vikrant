import React, { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Box, Text } from "@react-three/drei";
import * as THREE from "three";

function ShelfBox({ item, qty, position }) {
  const ref = useRef();
  useFrame(() => {
    ref.current.scale.y = THREE.MathUtils.lerp(ref.current.scale.y, qty / 5, 0.1);
  });
  const color = qty <= 3 ? "red" : qty <= 8 ? "orange" : "limegreen";

  return (
    <>
      <Box ref={ref} args={[1, qty / 5, 1]} position={position}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} />
      </Box>
      <Text position={[position[0], qty / 5 + 0.6, position[2]]} fontSize={0.3} color="white">
        {item}
      </Text>
    </>
  );
}

export default function Warehouse3D({ stock }) {
  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg h-[400px]">
      <h2 className="text-xl font-semibold mb-4 text-blue-400">🏭 Virtual Warehouse</h2>
      <Canvas shadows camera={{ position: [6, 6, 6], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 10, 5]} intensity={0.8} castShadow />
        <spotLight position={[-5, 8, 2]} angle={0.4} penumbra={1} intensity={0.4} />
        <OrbitControls enableZoom={true} enablePan={false} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#222" />
        </mesh>

        {Object.entries(stock).map(([item, qty], i) => (
          <Suspense fallback={null} key={item}>
            <ShelfBox item={item} qty={qty} position={[i * 2 - 2, qty / 10, 0]} />
          </Suspense>
        ))}
      </Canvas>
    </div>
  );
}
