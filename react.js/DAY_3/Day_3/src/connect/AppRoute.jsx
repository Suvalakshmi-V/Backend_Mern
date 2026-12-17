import About from '../pages/About'
import Home from '../pages/Home'
import Contact from '../pages/Contact'
import Servies from '../pages/Servies'
import Login from '../pages/Login'
import Register from '../pages/Register'
import AuthLayout from '../outlet/AuthLayout'
import { Route, Routes } from 'react-router-dom'

const AppRoute = () => {

  return (
   <>
   
   <Routes>
    <Route element={<AuthLayout/>}>
    
    <Route path='/' element ={<Home/>}/>
    <Route path='/about' element = {<About/>}/>
    <Route path='/contact' element = {<Contact/>}/>
    <Route path='/servies' element = {<Servies/>}/>
    </Route>
    
    <Route path ="/login"element ={<Login/>}/>
    <Route path ="/register"element ={<Register/>}/>
   </Routes>
  

   </>
  )
}

export default AppRoute