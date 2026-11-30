import React, { useState } from 'react'

const [objForm,setObjForm] = useState({name:"",date:"",status:""})

const handleChange = (e) =>{
 
setObjForm(e.target.name:e.target.value)

}

const ObjForm = () => {
  return (
    <>
    
<div>

   <input type="text" name='name' onChange={handleChange} placeholder='Enter the name'/>
   <input type="date" name='date' onChange={handleDate} />
   <input type="text" name='status' onChange={handleStatus} placeholder='Enter the Status'/>

</div>
    
    </>
  )
}

export default ObjForm