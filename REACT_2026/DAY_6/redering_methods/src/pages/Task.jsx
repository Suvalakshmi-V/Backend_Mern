import { Link } from "react-router-dom"
import Task1 from "../task/Task1"
import Task2 from "../task/Task2"
import Task3 from "../task/Task3"
import Task4 from "../task/Task4"


const Task = () => {
  return (
   <>
   <div className=" bg-amber-300 flex justify-between text-center items-center
    p-5 h-140  ">
   <div className="bg-amber-200 flex p-8 gap-9 ">
    <Link to="/Task1">Task-1</Link>
    <Link to="/Task2">Task-2</Link>
    <Link to="/Task3">Task-3</Link>
    <Link to="/Task4">Task-4</Link>
   </div>

    </div>
    </>
  )
}

export default Task