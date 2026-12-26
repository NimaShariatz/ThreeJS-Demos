import { Canvas, useFrame } from '@react-three/fiber'
import { Perf } from "r3f-webgpu-perf";
import { OrbitControls, useGLTF, Instances, Instance, Float } from "@react-three/drei"
import { ParkGLB } from "../../constants";

import { useEffect, useRef } from "react"
import * as THREE from 'three'


function SectionOne(){
  return(
    <Canvas camera={{ position: [0, 0, 6], rotation: [0, 0, 0], fov: 35, near: 0.1, far: 100 }}>
      <color args={['#FDF5E9']} attach="background" /> {/* sets background color */}
      <Perf position="top-left" showVRAM/>
      <Scene/>
      <OrbitControls/>
    </Canvas>
  )
}

function Scene(){
  const park = useGLTF(ParkGLB)

    const spheres: { position: [number, number, number]; scale: number; color: string; positionMultiplier: [number, number, number]; resetYPoint: number }[] = [
      { position: [0.25, 2.4, 0], scale: 1, color: "#a9698a", positionMultiplier: [0.05, 0.8, 0.7], resetYPoint: 20},
      { position: [0.25, 2.4, 0], scale: 1.5, color: "#a9698a", positionMultiplier: [0.05, 1, 0.7], resetYPoint: 20},
      { position: [0.25, 2.4, 0], scale: 1.85, color: "#a9698a", positionMultiplier: [0.05, 1, 1], resetYPoint: 20},
      { position: [0.25, 2.4, 0], scale: .9, color: "#a9698a", positionMultiplier: [0.1, 0.9, 0.9], resetYPoint: 20},
      { position: [0.25, 2.4, 0], scale: 1.5, color: "#a9698a", positionMultiplier: [0.05, 0.8, 0.7], resetYPoint: 20},
    ]


  useEffect(() => {
    park.scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const original = child.material as THREE.MeshStandardMaterial
        child.material = new THREE.MeshToonMaterial({
          color: original.color,
          map: original.map,
        })
      }
    })
}, [park.scene])


  return(
    <group position={[0, -1, 0]}>
      <primitive
        object={park.scene}
        scale = { 1.2 }
        rotation={[0, 0, 0]}
      />
      <Cubes position={[0, 3, -3]} rotation={180} scaleFactor={.8}/>
      <Cubes position={[1, 3, -4]} scaleFactor={.9}/>
      <Cubes position={[0, 4, -2]} rotation={180} scaleFactor={1}/>
      <Cubes position={[0, 4, -2]} scaleFactor={.7}/>
      <Cubes position={[1.5, 3, -2]} scaleFactor={1}/>

    <Instances limit={spheres.length}>
      <sphereGeometry args={[.25, 10, 10]} />
      <meshToonMaterial />
      {spheres.map((s, index) => (
        <SphereInstance
          key={index}
          position={s.position}
          scale={s.scale}
          color={s.color}
          positionMultiplier={s.positionMultiplier}
          resetYPoint={s.resetYPoint}
        />
      ))}
    </Instances>

      <ambientLight intensity={.6} color={"#ffeccd"}/>
      <pointLight color={"#ffde6f"} intensity={.8} position={[-0.25, 1.2, 0.8]}/>
      <pointLight color={"#ffde6f"} intensity={.8} position={[-.75, 1.2, 0.8]}/>
      <pointLight color={"#ffde6f"} intensity={4} position={[2, 2.5, 0]}/>
      <pointLight color={"#ffde6f"} intensity={.5} position={[.39, 0.72, .14]} decay={0.75}/>
    </group>
  )
}


interface SphereInstanceProps {
  position: [number, number, number];
  scale: number;
  color: string;
  positionMultiplier: [number, number, number];
  resetYPoint: number;
}

function SphereInstance({ position, scale, color, positionMultiplier, resetYPoint }: SphereInstanceProps) {
  const ref = useRef<THREE.Object3D>(null!);

  useFrame((_state, delta) => {
    if (!ref.current) return;
    if (ref.current.position.y > resetYPoint) {
      ref.current.position.set(position[0], position[1], position[2]);
    } else {
      ref.current.position.x += delta * positionMultiplier[0];
      ref.current.position.y += delta * positionMultiplier[1];
      ref.current.position.z += delta * positionMultiplier[2];
    }
  });

  return <Instance ref={ref} position={position} scale={scale} color={color} />;
}


type CubesProps = {
  position: [number, number, number]
  scaleFactor: number
  rotation?: number
}

function Cubes({ position, scaleFactor, rotation = 0 }: CubesProps) {
  // All instances share one 0.25 box geometry, so each scale is the original mesh size / 0.25.
  const cubes: { position: [number, number, number]; scale: number }[] = [
    { position: [0, 4, 0], scale: 1 },
    { position: [.25, 4, 0], scale: 1.5 },
    { position: [-.4, 4, 0], scale: 1.85 },
    { position: [-.4, 4, .25], scale: .9 },
    { position: [0, 4.25, -.25], scale: 1.5 },
  ]

  return (
    <Float floatingRange={[0, 0.12]} rotationIntensity={0} speed={5}>
    <group position={position} scale={scaleFactor} rotation={[0, THREE.MathUtils.degToRad(rotation), 0]}>
      <Instances>
        <boxGeometry args={[.25, .25, .25]} />
        <meshPhongMaterial shininess={100} color={"#ffffff"} />
        {cubes.map((cube, i) => (
          <Instance key={i} position={cube.position} scale={cube.scale} />
        ))}
      </Instances>
    </group>
    </Float>
  )
}


export default SectionOne