"use client";

import { useState, useRef, useMemo } from "react";
import Link from "next/link";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Line } from "@react-three/drei";
import * as THREE from "three";

export default function VectorVisualizer3DPage() {
  const [v1, setV1] = useState({ x: 2, y: 1, z: 0 });
  const [v2, setV2] = useState({ x: 1, y: 2, z: 0 });
  const [operation, setOperation] = useState("addition");

  const resultVector =
    operation === "addition"
      ? { x: v1.x + v2.x, y: v1.y + v2.y, z: v1.z + v2.z }
      : {
          x: v1.y * v2.z - v1.z * v2.y,
          y: v1.z * v2.x - v1.x * v2.z,
          z: v1.x * v2.y - v1.y * v2.x,
        };

  const makeVector = (v) => new THREE.Vector3(v.x, v.y, v.z);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-center w-full">
          3D Vector Addition & Multiplication Visualizer
        </h1>
        <Link
          href="/"
          className="absolute left-10 border-blue-500 border text-white py-2 px-4 rounded-xl transition duration-300"
        >
          ← Back
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Controls */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-md overflow-y-auto">
          <h2 className="text-xl font-semibold mb-4">Adjust Vectors</h2>

          <div className="space-y-6">
            {/* Vector v1 */}
            <VectorControls label="Vector v₁ (Blue)" vector={v1} setVector={setV1} />
            {/* Vector v2 */}
            <VectorControls label="Vector v₂ (Green)" vector={v2} setVector={setV2} />

            {/* Operation */}
            <div className="mt-6">
              <label className="block mb-2">Operation:</label>
              <select
                value={operation}
                onChange={(e) => setOperation(e.target.value)}
                className="bg-gray-700 p-2 rounded-lg w-full"
              >
                <option value="addition">Addition</option>
                <option value="multiplication">Cross Product</option>
              </select>
            </div>

            <div className="mt-6 text-lg">
              <p>
                Resultant Vector:{" "}
                <span className="text-blue-400 font-semibold">
                  ({resultVector.x.toFixed(2)}, {resultVector.y.toFixed(2)},{" "}
                  {resultVector.z.toFixed(2)})
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* 3D Visualization */}
        <div className="bg-gray-800 p-4 rounded-2xl shadow-md flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">3D Visualization</h2>
          <div className="w-full h-[400px] rounded-lg overflow-hidden">
            <Canvas camera={{ position: [6, 6, 6], fov: 45 }}>
              <ambientLight intensity={0.5} />
              <directionalLight position={[5, 5, 5]} intensity={0.8} />

              {/* Axes */}
              <Axes />

              {/* Vectors */}
              <Arrow v={makeVector(v1)} color="#60a5fa" />
              <Arrow v={makeVector(v2)} color="#34d399" />
              <Arrow v={makeVector(resultVector)} color="#f87171" />

              <OrbitControls />
            </Canvas>
          </div>
        </div>
      </div>

      {/* Explanation Section */}
      <div className="bg-gray-800 mt-10 p-8 rounded-2xl shadow-md">
        <h2 className="text-2xl font-bold mb-4">Understanding 3D Vector Operations</h2>

        <h3 className="text-xl font-semibold mb-2">Vector Addition</h3>
        <p className="text-gray-300 mb-4 leading-relaxed">
          In 3D, vector addition simply combines corresponding components:
        </p>
        <pre className="bg-gray-900 p-4 rounded-lg text-blue-400 mb-6">
          {`v₁ + v₂ = (x₁ + x₂, y₁ + y₂, z₁ + z₂)`}
        </pre>

        <h3 className="text-xl font-semibold mb-2">Cross Product</h3>
        <p className="text-gray-300 mb-4 leading-relaxed">
          The cross product produces a new vector **perpendicular** to both inputs.
          It’s given by:
        </p>
        <pre className="bg-gray-900 p-4 rounded-lg text-blue-400 mb-6">
          {`v₁ × v₂ = (
  y₁z₂ - z₁y₂,
  z₁x₂ - x₁z₂,
  x₁y₂ - y₁x₂
)`}
        </pre>

        <p className="text-gray-300 leading-relaxed">
          The direction follows the **right-hand rule**, and its magnitude equals the
          area of the parallelogram formed by v₁ and v₂.
        </p>
      </div>
    </div>
  );
}

/* === Helper Components === */

function VectorControls({ label, vector, setVector }) {
  return (
    <div>
      <h3 className="font-semibold mb-1">{label}</h3>
      {["x", "y", "z"].map((axis) => (
        <div key={axis} className="mb-2">
          <label className="block">
            {axis}: {vector[axis]}
          </label>
          <input
            type="range"
            min="-5"
            max="5"
            step="0.1"
            value={vector[axis]}
            onChange={(e) =>
              setVector({ ...vector, [axis]: parseFloat(e.target.value) })
            }
            className="w-full"
          />
        </div>
      ))}
    </div>
  );
}

function Axes() {
  return (
    <>
      <Line points={[[-5, 0, 0], [5, 0, 0]]} color="red" lineWidth={2} />
      <Line points={[[0, -5, 0], [0, 5, 0]]} color="green" lineWidth={2} />
      <Line points={[[0, 0, -5], [0, 0, 5]]} color="blue" lineWidth={2} />
    </>
  );
}

function Arrow({ v, color }) {
  const arrowRef = useRef();

  const arrow = useMemo(() => {
    const dir = v.clone().normalize();
    const length = v.length();
    const origin = new THREE.Vector3(0, 0, 0);
    const arrowHelper = new THREE.ArrowHelper(dir, origin, length, color, 0.3, 0.15);
    return arrowHelper;
  }, [v, color]);

  useFrame(() => {
    if (arrowRef.current) {
      arrowRef.current.setDirection(v.clone().normalize());
      arrowRef.current.setLength(v.length());
    }
  });

  return <primitive ref={arrowRef} object={arrow} />;
}
