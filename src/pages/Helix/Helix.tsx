import styles from "../Base.module.css"
import { Canvas, useFrame } from '@react-three/fiber'
import Menu from "../../components/menu/Menu"
import { rodList } from "../../constants"
import { Perf } from "r3f-webgpu-perf";
import { useRef } from "react"
import * as THREE from 'three'
import { OrbitControls, useHelper } from "@react-three/drei"



/*
  --FILE SUMMARY--
  - how to create basic shapes with ThreeJS and define their material
  - rendering large list of content with a 'For' loop
  - using useFrame() for animating objects on every frame
*/



function Helix(){
  return(
    <div className={styles.CanvasContainer}>
      <Menu/>
      <Canvas camera={{ position: [-0.3, 0, 6], rotation: [0, 0, 0], fov: 50, near: 0.1, far: 10 }}>
        <color args={['#C9BEBE']} attach="background" /> {/* sets background color */}
        <Perf position="top-left" showVRAM/>
        <Scene/>
        <OrbitControls/>
      </Canvas>
    </div>
  )
}

function Scene() {
  const pointLightHelper = useRef<THREE.PointLight>(null!);
  useHelper(pointLightHelper, THREE.PointLightHelper, 0.2, 'teal');
  
  const rodGroup = useRef<THREE.Group>(null);

   useFrame((_state, delta) => {
    if(rodGroup.current){
      rodGroup.current.rotation.x += delta * 0.3
    }
   })//useFrame

  return (
    <>
      <ambientLight intensity={2} color={"#fff"}/>
      <pointLight ref={pointLightHelper} color={"#ffffff"} intensity={5} position={[-2, 0, 5]}/> {/* we keep the light out of the group so it does NOT rotate with the helix */}

      <group ref={rodGroup} position={[0, 0, 0]}>
        {rodList.map((rod) => (
          <mesh key={rod.id} rotation={rod.rotation as [number, number, number]} position={rod.position as [number, number, number]}>
            <cylinderGeometry args={rod.arg_values as [number, number, number]}/>
            <meshPhongMaterial color={rod.color} shininess={20} specular={"#ffffff"} />
          </mesh>
        ))}
      </group>
    </>
  )
}


export default Helix