import Menu from "../../components/menu/Menu"
import styles from "../Base.module.css"
import { Canvas } from '@react-three/fiber'
import { Perf } from "r3f-webgpu-perf";
import { useEffect, useRef, useState } from "react"
import * as THREE from 'three'
import { OrbitControls, useGLTF, useHelper } from "@react-three/drei"
import { BicycleGLB } from "../../constants";
import { Float } from "@react-three/drei";

/*
  --FILE SUMMARY--
  - how to change the material of blender objects yet again
  - how to make both blender and ThreeJS objects clickable
  - how to have HTML content go on top of the <Canvas/>
  - how to make things dissappear on click (use 'visible' prop, avoid conditional rendering)
*/



/* -- Conditional Rendering --

  const [showObject, setshowObject] = useState(false);

  return (
    
    {showObject && 
      <primitive ... />
    }
    {!showObject && 
      <primitive ... />
    }
  )

  The benefit is that it saves on memory(RAM/VRAM). If you are conditionally rendering a whole component, then it would also stop
  firing the useFrame() in it as well. However there is a sudden fps drop because the CPU has to garbage collect, recompile shaders (for lights), and pass heavy 
  geometry/texture data back across the bridge to the GPU. Removing lights via conditional rendering is also very expensive, again causing a recompile.
  In other words: avoid conditional rendering unless it's absolutely necassary (which for our low poly stuff, should not be).
  
  Stick to using "visible" or just moving objects out of view. Remember: if the camera doesn't see it, its not being rendered.
*/



function BicycleCube(){
  const [showPopup, setShowPopup] = useState(false);

  return(
    <>
      <div className={styles.CanvasContainer}>
        <Menu/>
        <Canvas camera={{ position: [0, 7, 7], fov: 40, near: 0.1, far: 110 }}>
          <color args={['#ddc3e9']} attach="background" /> {/* sets background color */}
          <Perf position="top-left" showVRAM/>
          <Scene setShowPopup={setShowPopup}/>
          <OrbitControls/>
        </Canvas>
      </div>

      {showPopup &&
        <div className={styles.PopupContainer} onClick={ () => setShowPopup(false)}>
          <div className={styles.ContentContainer} onClick={(e) => e.stopPropagation()}>
            <h1>Popup!</h1>
            <button onClick={ () => setShowPopup(false)}>Exit</button>
          </div>
        </div>
      }
    </>
  )
}



function Scene({ setShowPopup }: { setShowPopup: (value: boolean) => void }){
  const [visibility, setVisibility] = useState(false);
  const bicycle = useGLTF(BicycleGLB);
  const pointLightHelper = useRef<THREE.PointLight>(null!);
  useHelper(pointLightHelper, THREE.PointLightHelper, 0.5, 'teal');

  useEffect(() => {
    bicycle.scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const original = child.material as THREE.MeshStandardMaterial
        child.material = new THREE.MeshToonMaterial({
          color: original.color,
          map: original.map,
        })
      }
    })
  }, [bicycle.scene])

  

  return(
    <group position={[0, -2 ,0]}>
      <primitive
        object={bicycle.scene}
        scale = { 1.2 }
        onClick={() => setShowPopup(true)}
        onPointerOver={() => (document.body.style.cursor = "pointer")}
        onPointerOut={() => (document.body.style.cursor = "auto")}
      />
      <pointLight ref={pointLightHelper} color={"#ffffff"} intensity={75} position={[-3, 4, 3]}/>

      <group position={[0, 3, -3]}>
        <Float floatingRange={[0, 0.12]} rotationIntensity={0} speed={5} onClick={ () => setVisibility(!visibility)}>
          <mesh
            position={[0, 0, -0]}
            visible={visibility} // Use visibility, or an opacity animation -> 0 to make things dissappear. Avoid conditional rendering where possible.
            onPointerOver={() => (document.body.style.cursor = "pointer")}
            onPointerOut={() => (document.body.style.cursor = "auto")}
          >
            <octahedronGeometry args={[0.5, 0]}/>
            <meshBasicMaterial color={"#1b54ff"} />
          </mesh>

          <mesh
            position={[-3, 0, 0]}
            visible={!visibility} // Use visibility, or an opacity animation -> 0 to make things dissappear. Avoid conditional rendering where possible.
            onClick={ () => setVisibility(!visibility)}
            onPointerOver={() => (document.body.style.cursor = "pointer")}
            onPointerOut={() => (document.body.style.cursor = "auto")}
          >
            <octahedronGeometry args={[0.5, 0]}/>
            <meshBasicMaterial color={"#f73636"} />
          </mesh>
        </Float>
      </group>
    </group>
  )
}





export default BicycleCube