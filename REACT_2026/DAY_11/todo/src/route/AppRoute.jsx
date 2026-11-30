import { Route, Routes } from "react-router-dom"
import NavBar from "../components/NavBar"
import Home from "../pages/Home"
import Todo from "../pages/Todo"

const AppRoute = () => {
  return (
   <>
   <div>
 <NavBar/>

<Routes>
 
 <Route path = "/"  element={<Home/>} />
 <Route path = "/todo"  element={<Todo/>} />



</Routes>


   </div>
   </>
  )
}

export default AppRoute