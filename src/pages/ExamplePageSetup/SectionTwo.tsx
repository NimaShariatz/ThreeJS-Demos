import { Canvas } from '@react-three/fiber'
import { Perf } from "r3f-webgpu-perf";
import { OrbitControls } from "@react-three/drei"
import { useGLTF } from '@react-three/drei';
import { MicroWaveGLB } from '../../constants';
import { useEffect } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'

function SectionTwo(){
  return(
    <Canvas camera={{ position: [0, 0, 6], rotation: [0, 0, 0], fov: 35, near: 0.1, far: 100 }}>
      <color args={['#f8d5a1']} attach="background" /> {/* sets background color */}
      <Perf position="top-left" showVRAM/>
      <Scene/>
      <OrbitControls/>
    </Canvas>
  )
}


function Scene(){

  const microwave = useGLTF(MicroWaveGLB)

useEffect(() => {
  const door = microwave.scene.getObjectByName('MicrowaveDoor')
  if (!door) return

  const microwaveDoor = gsap.to(door.rotation, {
    y: THREE.MathUtils.degToRad(-230),
    duration: 2,
    delay: 1,
    ease: "power1.inOut",
  })

  return () => { microwaveDoor.kill() }
}, [microwave.scene])


  return(
    <group position={[0, -1, 0]}>
      <primitive
        object={microwave.scene}
        scale = { .7 }
        rotation={[0, 0, 0]}
      />
      <ambientLight intensity={2} color={"#fff5e4"}/>
      <pointLight color={"#ffffff"} intensity={5} position={[-0.25, 3, 1]}/>
    </group>
  )
}

export default SectionTwo