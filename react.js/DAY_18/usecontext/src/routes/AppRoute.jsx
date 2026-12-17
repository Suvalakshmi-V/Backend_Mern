import { Route } from "react-router-dom"
import NavBar from "../component/NavBar"
import Home from "../pages/Home"
import About from "../pages/About"
import Help from "../pages/Help"

const AppRoute = () => {
  return (
  <>
  <div>
     
     <NavBar/>

     <Routes>

    <Route path="/" element = {<Home/>} />
    <Route path="/about" element = {<About/>} />
    <Route path="/help" element = {<Help/>} />

     </Routes>
  

  </div>
  
  </>
  )
}

export default AppRoute