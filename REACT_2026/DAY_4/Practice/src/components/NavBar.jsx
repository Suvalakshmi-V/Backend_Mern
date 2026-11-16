import {Link} from 'react-router-dom'
//import Logo from '/src/assets/images/logo/logo2.jpg'
import { useLocation } from "react-router-dom";

const NavBar = () => {


  return (
    <>

    
    <div className = " bg-orange-600
    flex p-3 m-2 text-white justify-between ">
        <div>
       

        </div>

        <div className = "mx-15 flex gap-10 text-2xl text-white">

            <Link to = "/">Home</Link>
            <Link to = "/about">About</Link>
            <Link to = "/service">Service</Link>
            <Link to = "/contact">Contact</Link>
            <Link to = "/login">Login</Link>
            <Link to = "/register">Register</Link>
            
        </div>
    </div>

    
    </>
  )
}

export default NavBar