import { useFrame, type ThreeEvent } from '@react-three/fiber'
// import { Perf } from "r3f-webgpu-perf";
// import { useHelper } from "@react-three/drei"
// import { OrbitControls } from "@react-three/drei"
import { useGLTF, Float, Instances, Instance } from '@react-three/drei';
import { MicroWaveGLB } from '../../constants';
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { rodList } from '../../constants';
import PausableCanvas from './PausableCanvas';


interface SectionTwoProps {
  play: boolean
}

function SectionTwo( {play}: SectionTwoProps){
  return(
    <PausableCanvas camera={{ position: [0, 0, 6], rotation: [0, 0, 0], fov: 35, near: 0.1, far: 100 }}>
      <color args={['#FDF5E9']} attach="background" /> {/* sets background color */}
      {/* <Perf position="top-left" showVRAM/> */}
      <Scene play={play}/>
      {/* <OrbitControls/> */}
    </PausableCanvas>
  )
}


function Scene({ play }: { play: boolean }){
  const microwave = useGLTF(MicroWaveGLB);
  const fullGroup = useRef<THREE.Group>(null);
  const rodGroup = useRef<THREE.Group>(null);
  // const pointLightHelper = useRef<THREE.PointLight>(null!);
  // useHelper(pointLightHelper, THREE.PointLightHelper, 0.2, 'teal');

  useEffect(() => {
    const door = microwave.scene.getObjectByName('MicrowaveDoor')
    if (!door) return
    if (!play) return

    const microwaveDoor = gsap.to(door.rotation, {
      y: THREE.MathUtils.degToRad(-230),
      duration: 1.8,
      delay: .5,
      ease: "power1.inOut",
    })

    return () => { microwaveDoor.revert() }
  }, [play, microwave.scene])


  useEffect(() => {
    if (!play || !fullGroup.current) return

    const moveTween = gsap.to(fullGroup.current.position, {
      x: 1.25,
      duration: 1.8,
      delay: .1,
      ease: "power1.inOut",
    })

    const spinTween = gsap.to(fullGroup.current.rotation, {
      y: THREE.MathUtils.degToRad(-30),
      duration: 1.8,
      delay: .25,
      ease: "power1.inOut",
    })

    return () => {
      moveTween.kill() //If you later let "play" return to false when you scroll away, the cleanup would run then too. .kill() would freeze the slide and spin where they are, instead of letting them continue out of view.
      spinTween.kill() //otherwise, they do nothing right now. But i added them anyway for housekeeping purposes.
    }
  }, [play])

  const handleRodEnter = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    if (!rodGroup.current) return
    gsap.to(rodGroup.current.scale, { x: 0.062, y: 0.082, z: 0.082, duration: 0.3, ease: "power1.out", overwrite: true })
  }

  const handleRodLeave = () => {
    if (!rodGroup.current) return
    gsap.to(rodGroup.current.scale, { x: 0.058, y: 0.058, z: 0.058, duration: 0.3, ease: "power1.out", overwrite: true })
  }



  useFrame((_state, delta) => {
    if(rodGroup.current){
      rodGroup.current.rotation.y += delta * 0.4
    }
  })//useFrame


  return(
    <group position={[10, -1, 0]} ref={fullGroup}>
      <Float floatingRange={[0, 0.08]} rotationIntensity={0} speed={3}>
        <primitive
          object={microwave.scene}
          scale = { .7 }
          rotation={[0, 0, 0]}
        />

        <group position={[-0.15, 0.77, -0.6]} rotation={[0, 0, THREE.MathUtils.degToRad(90)]} ref={rodGroup} scale={0.058} onPointerEnter={handleRodEnter} onPointerLeave={handleRodLeave}>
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

        <ambientLight intensity={2} color={"#fff5e4"}/>
        <pointLight color={"#ffffff"} intensity={3} position={[-0.25, 3, -.25]}/>
        <pointLight color={"#ffee80"} intensity={6} position={[-0.25, 1, -1]}/>
      </Float>
    </group>
  )
}

export default SectionTwo