import { Routes, Route } from "react-router";

import './Global.css'
import HelixStart from "./pages/Helix/Helix";
import Home from "./pages/Home";

function App() {
  return (
    <Routes>
      <Route path="/" element={ <Home/> }/>
      <Route path="/Helix" element={ <HelixStart/> }/>
      
    </Routes>
  )}

  export default App