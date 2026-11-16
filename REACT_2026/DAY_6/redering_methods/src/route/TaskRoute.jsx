import {Routes,Route} from "react-router-dom"
import Task1 from "../task/Task1"
import Task2 from "../task/Task2"
import Task3 from "../task/Task3"
import Task4 from "../task/Task4"

const TaskRoute = () => {
  return (
    <>
    <div>

   <Routes>
    
   <Route path="/Task1" element={<Task1/>}/>
   <Route path="/task2" element={<Task2/>}/>
   <Route path="/task3" element={<Task3/>}/>
   <Route path="/task4" element={<Task4/>}/>

   </Routes>

    </div>
    
    </>
  )
}

export default TaskRoute