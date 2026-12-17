import { NavLink } from "react-router-dom"
import Task2 from "../task/Task2"
import Task1 from "../task/Task1"
import Task3 from "../task/Task3"


const ArrayObject = () => {

  return (
    <>
    <div>
   
  <NavLink to="/task1">TASK-1</NavLink>
  <NavLink to="/task2">TASK-2</NavLink>
  <NavLink to="/task3">TASK-3</NavLink>

    </div>
    
    </>
  )
}

export default ArrayObject