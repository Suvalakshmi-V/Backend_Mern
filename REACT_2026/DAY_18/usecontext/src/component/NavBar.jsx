import { Link } from "react-router-dom"


const NavBar = () => {
  return (
   <>
   
   <div className="bg-gray-400 p-4 text-white justify-between text-2xl flex item-center">

    <div>Logo</div>

    <div className="">
     
     <Link to = "/" >Home</Link>
     <Link to = "/about" >About</Link>
     <Link to = "/help" >Help</Link>

    </div>
   </div>
   
   </>
  )
}

export default NavBar