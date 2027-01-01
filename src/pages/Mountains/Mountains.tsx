import styles from "../Base.module.css"
import { Canvas } from '@react-three/fiber'
import { Perf } from "r3f-webgpu-perf";
import Menu from "../../components/menu/Menu";
import { useGLTF, Html } from "@react-three/drei"
import { MountainsGLB } from "../../constants";
import { useEffect, useRef } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'

/*
  --FILE SUMMARY--
  - how to change the default rendering material of Blender objects (meshStandard) into something else
  - how to use GSAP to animate the camera and change the colors of both background and objects
  - How to inject text into a 3D environment
*/


function Mountains(){
  return(
    <div className={styles.CanvasContainer}>
      <Menu/>
      <Canvas camera={{ position: [0, 0, 0], rotation: [0, 0, 0], fov: 40, near: 0.1, far: 110 }}> {/* try adding 'flat' as a prop to Canvas. Boldens meshBasic objects, but flattens any other colors of other materials */}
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
  const mountainsRef = useRef<THREE.Object3D>(null!)
  const { camera, scene } = useThree();

  /* useEffect triggered on startup */
  useEffect(() => {
    const ctx = gsap.context(() => { //will revert mountains to purple again on page change.
      mountains.scene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          const original = child.material as THREE.MeshStandardMaterial

          child.material = new THREE.MeshBasicMaterial({
            color: original.color,
            map: original.map,
            // if the rest of the params are not given, default values are used. Which is fine.
            // vertexColors: original.vertexColors,
            // transparent: original.transparent,
            // opacity: original.opacity,
            // alphaTest: original.alphaTest,
            // side: original.side,
          })
        }
      })
    

      gsap.to(camera.position, {
        x: 3,
        y: 0,
        z: 0,
        duration: 3,
        delay: 0.8,
        ease: "power1.inOut",
        onUpdate: () => {
          // Continuously point the camera at [x, y, z] cordinates as it moves
          //camera.lookAt(mountainsGroup.current.position);
          //camera.lookAt(0, 0, 0);
        },
      });

      gsap.to(camera.rotation, {
        x: 0,
        y: THREE.MathUtils.degToRad(20),
        z: 0,
        duration: 3,
        delay: 0.8,
        ease: "power1.inOut",
      });
      

      if (scene.background instanceof THREE.Color) {
        const targetBgColor = new THREE.Color('#cacced');
        gsap.to(scene.background, {
          r: targetBgColor.r,
          g: targetBgColor.g,
          b: targetBgColor.b,
          duration: 1,
          ease: 'power1.in',
          delay: 3.8,
        });
      }//if

      mountains.scene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          const targetColor = new THREE.Color();

          if (mesh.name === 'mountain_1') targetColor.set('#6770f7');
          else if (mesh.name === 'mountain_2') targetColor.set('#7981f4');
          else if (mesh.name === 'mountain_3') targetColor.set('#8890f2');
          else if (mesh.name === 'mountain_4') targetColor.set('#99a0ee');
          else if (mesh.name === 'mountain_5') targetColor.set('#abb1ed');

          const material = mesh.material as THREE.MeshBasicMaterial;
          if (material && material.color) {
            gsap.to(material.color, {
              r: targetColor.r,
              g: targetColor.g,
              b: targetColor.b,
              duration: 1,
              ease: 'power1.in',
              delay: 3.8,
              onComplete: () => {
                //when done, run the following. eg set a useState() to true...
              }
            });
          }//if
        }//if
      });//for
    })
    return () => ctx.revert() //will revert mountains to purple again on page change.
  }, [mountains.scene, camera, scene.background])

  return(
    <group ref={ mountainsGroup } position-x={6} position-y={-2} position-z={-22} >
      <primitive
        object={mountains.scene}
        scale = { 1.2 }
        ref={mountainsRef}
      />
      <Html
        position={[-5, 2, 15]}
        className={styles.HtmlClassMountain}
        center
        distanceFactor = {5} // tells drei to scale the HTML according to its distance from the camera
        occlude={ [ mountainsRef ] } //text dissappears when covered by this object (mountains)
      >
        <h6>These are some text that appear in a 3D environment.</h6>
        <p>
          This whole thing is basically a 3D div tag. You can do whatever you like to it.
          <br/>
          The tag will always face the camera
        </p>

      </Html>
    </group>
  )
}

export default Mountains