import styles from "../Base.module.css"
import { Canvas } from '@react-three/fiber'
import Menu from "../../components/menu/Menu"
import { Perf } from "r3f-webgpu-perf";
import { useRef } from "react"
import * as THREE from 'three'
import { OrbitControls, useHelper } from "@react-three/drei"
import { TutorialModelGLB } from "../../constants";
//import { TutorialModelOptimized } from "../../constants";
import { useGLTF } from "@react-three/drei";



/*
  --FILE SUMMARY--
  - show the general setup
  - how to import a blender model
  - basic lighting with the help of Drei
  - Blender optimization by joining as many objects as possible to cut down on the "DRAW CALLS" metric
*/



function TutorialModel(){
  return(
    <div className={styles.CanvasContainer}>
      <Menu/>
      <Canvas camera={{ position: [-0.3, 0, 6], rotation: [0, 0, 0], fov: 50, near: 0.1, far: 50 }}>
        <color args={['#ffee90']} attach="background" /> {/* sets background color */}
        <Perf position="top-left" showVRAM/>
        <Scene/>
        <OrbitControls/>
      </Canvas>
    </div>
  )
}

function Scene() {
  const TutorialGLB = useGLTF(TutorialModelGLB)
  //const TutorialGLB = useGLTF(TutorialModelOptimized) //we Join all the objects in Blender as much as possible, then export it. Draw Calls go from 48 -> 7
  const pointLightHelper = useRef<THREE.PointLight>(null!);
  useHelper(pointLightHelper, THREE.PointLightHelper, 0.2, 'teal');
  

  return (
    <>
      <group position={[0, -1, 0]}>
        <ambientLight intensity={0.7} color={"#fff"}/>
        <pointLight ref={pointLightHelper} color={"#ffffff"} intensity={5.5} position={[0, 2, 0]}/>
        <primitive
          object={TutorialGLB.scene}
          scale = { 1.2 }
        />
      </group>
    </>
  )
}


export default TutorialModel