import NavBar from "../components/NavBar"
import { Routes,Route } from "react-router-dom"
import Array from "../Pages/Array"
import Object from "../Pages/Object"
import ArrayObject from "../Pages/ArrayObject"

const AppRoute = () => {
  return (
    <>
    
    <NavBar/>

    <Routes>

    <Route path="/" element= {<Array/>}/>
    <Route path="/object" element= {<Object/>}/>
    <Route path="/arrayobject" element= {<ArrayObject/>}/>

    </Routes>
    </>
  )
}

export default AppRoute