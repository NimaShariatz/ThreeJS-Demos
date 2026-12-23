import styles from "../Base.module.css"
import { Canvas } from '@react-three/fiber'
import { Perf } from "r3f-webgpu-perf";
import Menu from "../../components/menu/Menu";
import { useGLTF } from "@react-three/drei"
import { MountainsGLB } from "../../constants";
import { useRef } from "react"
import * as THREE from 'three'


function Mountains(){
  return(
    <div className={styles.CanvasContainer}>
      <Menu/>
      <Canvas camera={{ position: [-0.3, 0, 6], rotation: [0, 0, 0], fov: 50, near: 0.1, far: 10 }}>
        <color args={['#e9dbc3']} attach="background" /> {/* sets background color */}
        <Perf position="top-left" showVRAM/>
        <Scene/>
      </Canvas>
    </div>
  )
}



function Scene(){
  const mountains = useGLTF(MountainsGLB)
  const mountainsGroup = useRef<THREE.Group>(null);
  return(
    <group  ref={ mountainsGroup } position-z={-10} position-x={4} position-y={-2}>
      <primitive
        object={mountains.scene}
        scale = { 1.2 }
      />
    </group>
  )
}




export default Mountains