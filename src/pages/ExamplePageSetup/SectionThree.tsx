import { Canvas } from '@react-three/fiber'
import { Perf } from "r3f-webgpu-perf";
// import { useHelper } from "@react-three/drei"
import { OrbitControls } from "@react-three/drei"



function SectionThree(){
  return(
    <Canvas camera={{ position: [0, 0, 6], rotation: [0, 0, 0], fov: 35, near: 0.1, far: 100 }} frameloop="demand"> {/* So it only renders on a prop change. <OrbitControls/> will trigger it as well */}
      <color args={['#FDF5E9']} attach="background" /> {/* sets background color */}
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



export default SectionThree