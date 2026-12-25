import styles from "./ExamplePageSetup.module.css"
import { Canvas } from '@react-three/fiber'
import { Perf } from "r3f-webgpu-perf";
import { OrbitControls } from "@react-three/drei"

function SectionOne(){
  return(
    <Canvas camera={{ position: [-0.3, 0, 6], rotation: [0, 0, 0], fov: 50, near: 0.1, far: 10 }}>
      <color args={['#fdf9f2']} attach="background" /> {/* sets background color */}
      <Perf position="top-left" showVRAM/>
      <Scene/>
      <OrbitControls/>
    </Canvas>
  )
}


function Scene(){
  return(
    <>

    </>
  )
}

export default SectionOne