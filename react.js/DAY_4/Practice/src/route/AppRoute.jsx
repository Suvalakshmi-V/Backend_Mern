import {Routes,Route} from 'react-router-dom'
import AuthLayout from '../layout/AuthLayout'
import Home from '../pages/Home'
import About from '../pages/About'
import Contact from '../pages/Contact'
import Service from '../pages/Service'
import Login from '../pages/Login'
import Register from '../pages/Register'

const AppRoute = () => {
  return (
    <>
    <Routes>

    <Route element = {<AuthLayout/>}>

    <Route path = '/' element = {<Home/>}/>
    <Route path = '/about' element = {<About/>}/>
    <Route path = '/service' element = {<Service/>}/>
    <Route path = '/contact' element = {<Contact/>}/>
    </Route>

    <Route path = '/login' element = {<Login/>}/>
    <Route path = '/register' element = {<Register/>}/>

    </Routes>
    
    </>
  )
}

export default AppRoute