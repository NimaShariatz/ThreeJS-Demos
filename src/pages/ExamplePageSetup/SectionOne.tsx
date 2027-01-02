import { useFrame, useThree } from '@react-three/fiber'
// import { Perf } from "r3f-webgpu-perf";
import { useGLTF, Instances, Instance, Float } from "@react-three/drei"
// import { OrbitControls } from "@react-three/drei"
import { ParkGLB } from "../../constants";
import gsap from 'gsap'
import { useEffect, useRef } from "react"
import * as THREE from 'three'
import PausableCanvas from './PausableCanvas';

function SectionOne(){
  return(
    <PausableCanvas camera={{ position: [0, 3, 4], rotation: [THREE.MathUtils.degToRad(25), 0, 0], fov: 35, near: 0.1, far: 100 }}>
      <color args={['#FDF5E9']} attach="background" /> {/* sets background color */}
      {/* <Perf position="top-left" showVRAM/> */}
      <Scene/>
      {/* <OrbitControls/> */}
    </PausableCanvas>
  )
}

function Scene(){
  const park = useGLTF(ParkGLB)
  const parkGroup = useRef<THREE.Group>(null);
  const {camera} = useThree()

  const spheres: { position: [number, number, number]; scale: number; color: string; positionMultiplier: [number, number, number]; resetYPoint: number }[] = [
    { position: [0.25, 2.4, 0], scale: .8, color: "#e7d560", positionMultiplier: [0.05, 0.6, -0.6], resetYPoint: 12},
    { position: [0.25, 2.4, 0], scale: .6, color: "#e7d560", positionMultiplier: [0.07, 0.4, -0.6], resetYPoint: 12},
    { position: [-0.6, 2.2, 0], scale: .6, color: "#f39b4d", positionMultiplier: [0.05, 0.45, -0.6], resetYPoint: 12},
    { position: [-0.6, 2.2, 0], scale: .4, color: "#f39b4d", positionMultiplier: [0.03, 0.38, -0.6], resetYPoint: 12},
    { position: [-0.6, 2.2, 0], scale: .25, color: "#f39b4d", positionMultiplier: [0.03, 0.3, -0.65], resetYPoint: 12},
    { position: [1, 2.2, -1.1], scale: .35, color: "#a9698a", positionMultiplier: [0.03, 0.48, -0.6], resetYPoint: 12},
    { position: [1, 2.2, -1.1], scale: .4, color: "#a9698a", positionMultiplier: [0.04, 0.6, -0.65], resetYPoint: 12},
    { position: [1.5, 1.5, -0.95], scale: .45, color: "#ff364e", positionMultiplier: [0.05, 0.6, -0.6], resetYPoint: 12},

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

    const rotationTween = gsap.to(camera.rotation, {
      x: 0, y: 0, z: 0,
      duration: 3,
      delay: 1,
      ease: "power1.inOut",
    })

    const positionTween = gsap.to(camera.position, {
      x: 0, y: 1.5, z: 6,
      duration: 5,
      delay: 1,
      ease: "power1.inOut",
    })

    return () => {
      rotationTween.kill()
      positionTween.kill()
    }

  }, [park.scene, camera])

  useFrame((_state, delta) => {
    if(parkGroup.current){
      parkGroup.current.rotation.y -= delta * 0.03
    }
   })//useFrame


  return(
    <group position={[0, 0, 0]} ref={parkGroup}>
      <primitive
        object={park.scene}
        scale = { 1.2 }
        rotation={[0, 0, 0]}
      />
      <Cubes position={[-1, 3, -3]} rotation={180} scaleFactor={.8}/>
      <Cubes position={[0, 2, -4]} scaleFactor={.9}/>
      <Cubes position={[-2, 4, -3]} rotation={180} scaleFactor={1}/>
      <Cubes position={[-0.5, 4, -2]} scaleFactor={.7}/>
      <Cubes position={[1, 3, -2.5]} scaleFactor={.7}/>
      <Cubes position={[0.5, 3, -2]} scaleFactor={1}/>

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
      <pointLight color={"#ffde6f"} intensity={.7} position={[-0.25, 1.2, 0.8]}/>
      <pointLight color={"#ffde6f"} intensity={.7} position={[-.75, 1.2, 0.8]}/>
      <pointLight color={"#ffde6f"} intensity={4} position={[2, 2.5, 0]}/>
      <pointLight color={"#ffde6f"} intensity={.5} position={[.39, 0.72, .14]} decay={0.75}/>
    </group>
  )
}


type CubesProps = {
  position: [number, number, number]
  scaleFactor: number
  rotation?: number
}

function Cubes({ position, scaleFactor, rotation = 0 }: CubesProps) {
  
  const cubes: { position: [number, number, number]; scale: number }[] = [
    { position: [0, 4, 0], scale: 1 },
    { position: [.25, 4, 0], scale: 1.5 },
    { position: [-.4, 4, 0], scale: 1.85 },
    { position: [-.4, 4, .25], scale: .9 },
    { position: [0, 4.25, -.25], scale: 1.5 },
  ]

  return (
    <Float floatingRange={[0, 0.15]} rotationIntensity={0} speed={6}>
    <group position={position} scale={scaleFactor} rotation={[0, THREE.MathUtils.degToRad(rotation), 0]}>
      <Instances>
        <boxGeometry args={[.25, .25, .25]} /> {/* // All instances share one 0.25 box geometry, so each scale is the original mesh size / 0.25. */}
        <meshPhongMaterial shininess={100} color={"#ffffff"} />
        {cubes.map((cube, i) => (
          <Instance key={i} position={cube.position} scale={cube.scale} />
        ))}
      </Instances>
    </group>
    </Float>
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

export default SectionOne