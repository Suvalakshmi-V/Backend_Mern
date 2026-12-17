import { NavLink } from "react-router-dom"


const NavBar = () => {
  return (
    <>
    
    <div className="bg-gray-600 flex text-2xl text-white justify-between p-5">
        <div>Todo</div>

        <div className="flex gap-10 mx-15">

    <NavLink to= " /">Home</NavLink>
    <NavLink to= "/todo">Todo</NavLink>

        </div>
    

    </div>
    </>
  )
}

export default NavBar