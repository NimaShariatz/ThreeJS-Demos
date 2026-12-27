import { Routes, Route } from "react-router";

import './Global.css'
import Playground from "./pages/Playground";
import HelixOptimizedAnimated from "./pages/Helix/HelixOptimizedAnimated";
import Helix from "./pages/Helix/Helix";
import Mountains from "./pages/Mountains/Mountains";
import BicycleCube from "./pages/Bicycle&Cube/Bicycle&Cube";
import ExamplePageSetup from "./pages/ExamplePageSetup/ExamplePageSetup";
import TutorialModel from "./pages/TutorialModel/TutorialModel";

function App() {
  return (
    <Routes>
      <Route path="/" element={ <Playground/> }/>
      <Route path="/TutorialModel" element={ <TutorialModel/> }/>
      <Route path="/Helix" element={ <Helix/> }/>
      <Route path="/HelixOptimizedAnimated" element={ <HelixOptimizedAnimated/> }/>
      <Route path="/Mountains" element={ <Mountains/>}/>
      <Route path="/Bicycle&Cube" element={ <BicycleCube/>}/>
      <Route path="/ExamplePageSetup" element={ <ExamplePageSetup/>}/>
    </Routes>
  )}

  export default App