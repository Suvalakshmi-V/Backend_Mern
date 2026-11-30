import { Routes,Route } from "react-router-dom"
import Task1 from "../task/Task1"
import Task2 from "../task/Task2"
import Task3 from "../task/Task3"
import ArrayObject from "../Pages/ArrayObject"

const TaskRoute = () => {
  return (
   <>
   
   <div>
  

    <Routes>
  
     <Route path="/task1" element={<Task1/>}/>
     <Route path="/task2" element={<Task2/>}/>
     <Route path="/task3" element={<Task3/>}/>

    </Routes>
   </div>
   
   </>
  )
}

export default TaskRoute