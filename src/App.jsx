import { Route, Routes } from "react-router-dom"
import Home from "./Pages/Home"
import About from "./Pages/About"
import Contact from "./Pages/Contact"
import ViewAll from "./Pages/ViewAll"
import Click from "./Pages/Click"


function App(){
  return <div>
    <Routes>
      <Route path="/" element= {<Home/>} />
      <Route path="/About" element={<About/>} />
      <Route path="/Contact" element={<Contact/>} />
      <Route path="/ViewAll" element={<ViewAll/>} />
      <Route path="/Click" element={<Click/>} />
    </Routes>
    
  </div>
}

export default App