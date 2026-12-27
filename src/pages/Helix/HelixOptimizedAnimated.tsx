import styles from "../Base.module.css"
import { Canvas, useThree, useFrame } from '@react-three/fiber'
import Menu from "../../components/menu/Menu"
import { rodList } from "../../constants"
import { Perf } from "r3f-webgpu-perf";
import { useRef, useEffect } from "react"
import gsap from 'gsap'
import * as THREE from 'three'
import { useHelper } from "@react-three/drei"
import { Instances, Instance } from "@react-three/drei"

/*
  --FILE SUMMARY--
  - how to optimize ThreeJS created shapes to cut down on "DRAW CALLS" metric by using <Instances/>
  - how to use GSAP to animate the camera movement and rotation
*/




function HelixOptimizedAnimated(){
  return(
    <div className={styles.CanvasContainer}>
      <Menu/>
      <Canvas camera={{ position: [-0.3, 0, 3], rotation: [0, 0, THREE.MathUtils.degToRad(45)], fov: 50, near: 0.1, far: 10 }}>
        <Perf position="top-left" showVRAM/>
        <color args={['#C9BEBE']} attach="background" /> {/* sets background color */}
        <Scene/>

      </Canvas>
    </div>
  )
}

function Scene() {
  const pointLightHelper = useRef<THREE.PointLight>(null!);
  useHelper(pointLightHelper, THREE.PointLightHelper, 0.2, 'teal');
  
  const rodGroup = useRef<THREE.Group>(null);

  const {camera} = useThree()

    useEffect(() => {
      gsap.to(camera.position, {
        x:-0.3,
        y:0,
        z:6,
        duration: 5,
        delay: 1,
        ease: "power1.inOut",
      })

      gsap.to(camera.rotation, {
        x:0,
        y:0,
        z:0,
        duration: 3,
        delay: 1,
        ease: "power1.inOut",
      })
    },[camera.position, camera.rotation])//useEffect - fires on startup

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
        <Instances limit={rodList.length}>
          <cylinderGeometry args={[0.13, 0.13, 3]} />
          <meshPhongMaterial shininess={20} specular={"#ffffff"} />
          {rodList.map((rod) => (
            <Instance
              key={rod.id}
              position={rod.position as [number, number, number]}
              rotation={rod.rotation as [number, number, number]}
              color={rod.color}
            />
          ))}
        </Instances>
      </group>
    </>
  )
}


export default HelixOptimizedAnimated