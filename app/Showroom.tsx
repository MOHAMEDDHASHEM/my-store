"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, OrbitControls, useGLTF } from "@react-three/drei";
import { Box3, Group, Vector3 } from "three";

type Item = {
  name: string;
  description: string;
  shirt: string;
  pants: string;
  model?: string; // مثال: "/hoodie.glb" (حط الملف في فولدر public)
};

// غيّر القطع من هنا
const items: Item[] = [
  { name: "BLACK TEE", description: "تيشيرت أسود بقصة واسعة", shirt: "#27272a", pants: "#6b4423" },
  { name: "SUNSET HOODIE", description: "هودي برتقالي تقيل", shirt: "#ea580c", pants: "#27272a" },
  { name: "FOREST FIT", description: "طقم أخضر مريح", shirt: "#166534", pants: "#a8a29e" },
];

// مانيكان مؤقت مرسوم بالكود
function Mannequin({ shirt, pants }: { shirt: string; pants: string }) {
  const skin = <meshStandardMaterial color="#18181b" metalness={0.7} roughness={0.25} />;
  return (
    <group>
      <mesh position={[0, 1.45, 0]} scale={[1, 1.25, 1]}>
        <sphereGeometry args={[0.22, 32, 32]} />
        {skin}
      </mesh>
      <mesh position={[0, 1.12, 0]}>
        <cylinderGeometry args={[0.1, 0.12, 0.2, 24]} />
        {skin}
      </mesh>
      <mesh position={[0, 0.55, 0]} scale={[1, 1, 0.6]}>
        <cylinderGeometry args={[0.5, 0.38, 1, 32]} />
        <meshStandardMaterial color={shirt} roughness={0.85} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side}>
          <group position={[side * 0.52, 0.9, 0]} rotation={[0, 0, side * 0.18]}>
            <mesh position={[0, -0.18, 0]}>
              <capsuleGeometry args={[0.13, 0.3, 8, 16]} />
              <meshStandardMaterial color={shirt} roughness={0.85} />
            </mesh>
            <mesh position={[0, -0.7, 0]}>
              <capsuleGeometry args={[0.075, 0.65, 8, 16]} />
              {skin}
            </mesh>
          </group>
          <mesh position={[side * 0.19, -0.65, 0]}>
            <capsuleGeometry args={[0.16, 1.15, 8, 16]} />
            <meshStandardMaterial color={pants} roughness={0.9} />
          </mesh>
          <mesh position={[side * 0.19, -1.45, 0.08]}>
            <boxGeometry args={[0.24, 0.14, 0.45]} />
            <meshStandardMaterial color="#e7e5e4" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// بيعرض ملف 3D حقيقي ويظبط حجمه لوحده
function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const { object, scale, offset } = useMemo(() => {
    const object = scene.clone(true);
    const box = new Box3().setFromObject(object);
    const size = box.getSize(new Vector3());
    const center = box.getCenter(new Vector3());
    return { object, scale: 3.2 / size.y, offset: center.negate() };
  }, [scene]);

  return (
    <group scale={scale}>
      <primitive object={object} position={offset} />
    </group>
  );
}

// بيلف المانيكان لوحده
function Spinner({ children }: { children: React.ReactNode }) {
  const ref = useRef<Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.5;
  });
  return <group ref={ref}>{children}</group>;
}

export default function Showroom() {
  const [index, setIndex] = useState(0);
  const item = items[index];

  return (
    <section className="grid items-center gap-8 bg-[radial-gradient(circle_at_center,#7c2d12,#000_70%)] px-6 py-16 md:grid-cols-2">
      <div className="text-center">
        <h2 className="text-5xl font-black md:text-7xl">{item.name}</h2>
        <p className="mt-4 text-lg text-orange-100">{item.description}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {items.map((option, i) => (
            <button
              key={option.name}
              onClick={() => setIndex(i)}
              className={`cursor-pointer rounded-full border border-orange-300/50 px-5 py-3 text-sm font-bold transition ${
                i === index ? "bg-orange-300 text-black" : ""
              }`}
            >
              {option.name}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[70vh] cursor-grab">
        <Canvas camera={{ position: [0, 0, 6], fov: 40 }}>
          <ambientLight intensity={1} />
          <directionalLight position={[3, 4, 5]} intensity={2.5} />
          <pointLight position={[-3, 1, -2]} color="#fb923c" intensity={40} />
          <pointLight position={[3, -1, -2]} color="#fb923c" intensity={25} />
          <Suspense fallback={null}>
            <Spinner>
              {item.model ? (
                <Model url={item.model} />
              ) : (
                <Mannequin shirt={item.shirt} pants={item.pants} />
              )}
            </Spinner>
          </Suspense>
          <mesh position={[0, -1.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.1, 0.025, 16, 100]} />
            <meshBasicMaterial color="#fb923c" />
          </mesh>
          <ContactShadows position={[0, -1.58, 0]} opacity={0.6} blur={2} />
          <OrbitControls enableZoom={false} enablePan={false} />
        </Canvas>
      </div>
    </section>
  );
}
