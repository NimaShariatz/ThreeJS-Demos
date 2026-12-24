import Menu from "../../components/menu/Menu"
import styles from "../Base.module.css"
import { Canvas } from '@react-three/fiber'
import { Perf } from "r3f-webgpu-perf";

// Popup on bicycle click with HTML "click bike"
// Rotate wheels
// Spheres that change color on click with drei bounce

function BicycleCube(){
  return(
    <div className={styles.CanvasContainer}>
      <Menu/>
      <Canvas camera={{ position: [0, 0, 0], rotation: [0, 0, 0], fov: 40, near: 0.1, far: 110 }}>
        <color args={['#ddc3e9']} attach="background" /> {/* sets background color */}
        <Perf position="top-left" showVRAM/>
        <Scene/>
      </Canvas>
    </div>
  )
}



function Scene(){

  return(
    <group>

    </group>
  )
}





export default BicycleCube