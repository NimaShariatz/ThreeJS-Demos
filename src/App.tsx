import { Routes, Route } from "react-router";

import './Global.css'
import Home from "./pages/Home";
import HelixOptimizedAnimated from "./pages/Helix/HelixOptimizedAnimated";
import Helix from "./pages/Helix/Helix";

function App() {
  return (
    <Routes>
      <Route path="/" element={ <Home/> }/>
      <Route path="/Helix" element={ <Helix/> }/>
      <Route path="/HelixOptimizedAnimated" element={ <HelixOptimizedAnimated/> }/>
    </Routes>
  )}

  export default App