import { Routes,Route } from "react-router-dom"
import NavBar from "../components/NavBar"
import Header from "../components/Header"
import Task from "../pages/Task"
import Courses from "../components/Courses"
import Footer from "../components/Footer"


const AppRoute = () => {
  return (
   <>
   <div>
    <NavBar/>

    <Routes>

    <Route path = "/" element = {<Header/>} />
    <Route path = "/task" element = {<Task/>} />
    <Route path = "/coursedetail" element = {<Courses/>} />
    <Route path = "/footer" element = {<Footer/>} />

    </Routes>
   </div>
   </>
  )
}

export default AppRoute