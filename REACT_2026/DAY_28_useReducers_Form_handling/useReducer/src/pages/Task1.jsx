import React, { useEffect, useState } from 'react'

const Task1 = () => {

    const [student,setStudent] = useState({studname : "",studemail : "",studage : "",studcourse : ""})

    const [showData,setShowData] =useState([])
    const [editId,setEditId] = useState(null)
    

    const handleChange = (e) =>{

      setStudent((p)=>({...p,[e.target.name]:e.target.value}))

    }

    const handleClick = (e) =>{

       e.preventDefault()

       if(!student.studname || !student.studemail || !student.studage || !student.studcourse){
        alert("Please Fill all Fields")
        return

       }


      let getLocalData = JSON.parse(localStorage.getItem("sladb")) || [] 

      getLocalData.push(student)

    localStorage.setItem("sladb",JSON.stringify(getLocalData))

    alert('Successfully Done ')

    setStudent({studname : "",studemail : "", studage : "",studcourse : ""})
    
    getDatas()

    }

       const getDatas = () => {

       let getLocalData = JSON.parse(localStorage.getItem("sladb")) || []

       console.log(getLocalData);

       setShowData(getLocalData)

}

   const handleEdit = (e,i) => {

   setStudent(e)
   setEditId(i)

   }

   const handleUpdate = (e) => {

    e.preventDefault()

      let getLocalData = JSON.parse(localStorage.getItem("sladb")) || []
      
      const getValue = getLocalData.map((e,i)=>i==editId? student:e)

      localStorage.setItem("sladb",JSON.stringify(getValue))

      setStudent({studname : "",studemail : "", studage : "",studcourse : ""})

      alert("Student Data Succefully Updated")

      setEditId(null)

      getDatas()
   }


   const handleDelete = (eid) =>{

    let getLocalData = JSON.parse(localStorage.getItem("sladb")) || []

    const deleteData = getLocalData.filter((e,i)=>i !==eid)

    localStorage.setItem("sladb",JSON.stringify(deleteData))

    alert("Data's Successfully Deleted")

    getDatas()

   }

  useEffect(()=>{

    getDatas()

  },[])
   

  return (
    <>
    <div>

<form className='flex p-5 justify-between  '>

<input className='p-2 border rounded' type = "text" name = "studname" onChange={handleChange} placeholder='Enter Student Name' value = {student.studname} />
<input className='p-2 border rounded' type = "email" name = "studemail" onChange={handleChange} placeholder='Enter Student Email' value = {student.studemail} />
<input className='p-2 border rounded' type = "number" name = "studage" onChange={handleChange} placeholder='Enter Student Age' value = {student.studage} />
<input className='p-2 border rounded' type = "text" name = "studcourse" onChange={handleChange} placeholder='Enter Student Course' value = {student.studcourse} />


{editId===null? <button className = "p-3 rounded-3xl border" onClick={handleClick}>Add Student Details</button> : <button onClick = {handleUpdate}>Update</button>}

</form>

<div className=''>
  <table border={"2"} >

  <thead className=''>
    <tr><th>S.no</th><th>Name</th><th>Email</th>
    <th>Age</th><th>Course</th></tr>
  </thead>

  <tbody>

{setShowData.length == 0 ? ( <tr><td colSpan={3}> No Data Found</td></tr> ): (showData.map((e,i)=>(

  <tr key = {i}>

    <td>{i+1}</td>
    <td>{e.studname}</td>
    <td>{e.studemail}</td>
    <td>{e.studage}</td>
    <td>{e.studcourse}</td>

    <td>

    <button onClick={()=>handleEdit(e,i)}>Edit</button>
    <button onClick={()=>handleDelete(i)}>Delete</button>

</td>

  </tr>
)))}

  </tbody>

  </table>

</div>

    </div>
    </>
  )
}

export default Task1