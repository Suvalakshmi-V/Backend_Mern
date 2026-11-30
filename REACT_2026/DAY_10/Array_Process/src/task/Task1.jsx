import { useState } from "react"

const Task1 = () => {

  const [show,setShow]=useState(null)

    const [employeeData,setEmployeeData] = useState(

[
  { id: 101, name: "Arun V", salary: 25000 },
  { id: 102, name: "Bala A", salary: 45000 },
  { id: 103, name: "Kumar M", salary: 60000 },
  { id: 104, name: "Vijay J", salary: 35000 },
  { id: 105, name: "Priya G", salary: 55000 },
  { id: 106, name: "Praveen G", salary: 65000 }
])

const handleClick = () =>{
  const copy = [...employeeData]

  const filter = copy.filter((e,i)=>e.salary>40000)

  setEmployeeData(filter)
}

  return (
   <>
   
   <div className="bg-purple-300 min-h-screen
   grid grid-cols-1 md:grid-cols-2 gap-8 p-10">

       
        {employeeData.map((e,i)=>(

           <div key = {i} className="bg-white flex flex-col rounded-2xl
           hover:shadow hover:-translate-y-2 transition duration-500
           shadow-lg gap-5 p-6 items-center">

    <div className="text-center space-y-3">
            <h1 className="text-3xl font-mono text-red-600">{e.id}</h1>
            <h1 className="text-2xl font-bold text-blue-900">{e.name}</h1>
            <h1 className="text-xl font-bold text-red-600">$.{e.salary}</h1>

           </div>
          
      
       </div>
        ))}
<div>
   <button className=" bg-purple-700 p-5 w-30 rounded text-xl text-white font-bold" onClick={handleClick}>Filter</button>
</div>
        
   </div>
   </>
  )
}

export default Task1