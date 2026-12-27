import { Link } from "react-router"
import styles from "./Menu.module.css"




function Menu(){
  return(
    <>
      <div className={styles.menuContainer}>
        <Link to="/">Playground</Link>
        <Link to="/TutorialModel">Tutorial Model</Link>
        <Link to="/Helix">Helix</Link>
        <Link to="/HelixOptimizedAnimated">Helix Optimized & Animated</Link>
        <Link to="/Mountains">Mountains</Link>
        <Link to="/Bicycle&Cube">Bicycle & Cube</Link>
        <Link to="/ExamplePageSetup">Example Page</Link>
      </div>
    </>
  )
}
export default Menu