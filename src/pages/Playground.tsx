import styles from "./Home.module.css"
import { OrbitControls } from "@react-three/drei"
import { Canvas } from '@react-three/fiber'
import Menu from "../components/menu/Menu"
import { Perf } from "r3f-webgpu-perf";

function Playground(){
  return(
    <div className={styles.CanvasContainer}>
      <Menu/>
      <Canvas camera={{fov: 45, near: 0.1, far: 300}}>
        <Perf position="top-left" showVRAM/>
        <color args={ [ '#0D0F22' ] } attach="background" /> {/* sets background color */}
        <OrbitControls rotateSpeed={0.45} makeDefault/>
        <mesh>
          <boxGeometry args={[2,2,2]}/>
          <meshBasicMaterial color={"#7bc1ed"} />
        </mesh>

      </Canvas>
    </div>

  )
}

export default Playground