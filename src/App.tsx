import { Routes, Route } from "react-router";

import './Global.css'
import Playground from "./pages/Playground";
import HelixOptimizedAnimated from "./pages/Helix/HelixOptimizedAnimated";
import Helix from "./pages/Helix/Helix";
import Mountains from "./pages/Mountains/Mountains";

function App() {
  return (
    <Routes>
      <Route path="/" element={ <Playground/> }/>
      <Route path="/Helix" element={ <Helix/> }/>
      <Route path="/HelixOptimizedAnimated" element={ <HelixOptimizedAnimated/> }/>
      <Route path="/Mountains" element={ <Mountains/>}/>
    </Routes>
  )}

  export default App