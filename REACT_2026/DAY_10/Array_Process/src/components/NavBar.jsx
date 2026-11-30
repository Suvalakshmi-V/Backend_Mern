import Array from "../Pages/Array"
import { NavLink } from "react-router-dom"
import Object from "../Pages/Object"
import ArrayObject from '../Pages/ArrayObject'
 
const NavBar = () => {

  return (
  <>
  <div className="bg-gray-600 flex text-2xl justify-between  items-center text-white p-4 ">

    <div className=" p-2  rounded-2xl">Rendering</div>
    <div className="mx-15 flex gap-15">
      <NavLink className="" to="/">Array</NavLink>
      <NavLink to="/object">Object</NavLink>
      <NavLink to="/arrayobject">ArrayObject</NavLink>

    </div>
    </div></>
  )
}

export default NavBar