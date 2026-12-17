import { Link } from "react-router-dom"


const NavBar = () => {
  return (
    <>
    <div className="bg-gray-600 flex justify-between
     p-5 items-center text-white text-2xl">
        <div>DAY-6</div>

        <div className="mx-15 flex gap-10">
            <Link to="/">Header</Link>
            <Link to="/task">Task</Link>
            <Link to="/coursedetail">Courses</Link>
            <Link to="/footer">Footer</Link>
        </div>
    </div>
    
    </>
  )
}

export default NavBar