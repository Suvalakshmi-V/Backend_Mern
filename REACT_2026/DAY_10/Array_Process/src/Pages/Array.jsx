import {useState} from 'react'

const Array = () => {
 const [arr,setArr] = useState(["Mouse","HeadPhone","Watch","Laptop","KeyBoard"]) 

 const handleClick =()=>{
     let copy = [...arr]
     copy.push("Mern")
    setArr(copy)

 }

 const handleUpdate =(uid)=>{

   let copy = [...arr]

   copy[uid] = "Suvalakshmi"

   setArr(copy)

 }

 const handledelete = (del)=> {

  let copy = [...arr]

  let deletedata = copy.filter((e,i)=>i !== del)

  setArr(deletedata)


 }



  return (
    <>
    <div className='min-h-screen bg-slate-100 p-6 '>
      <div className='max-w-3xl mx-auto'>
        <h1 className='text-2xl text-blue-950 font-bold text-center mb-5'>
          Array Process using useState  </h1>

          
          <p className="text-center text-gray-500 mb-10">
            Add | Delete | Update
          </p>

      </div>
  
{arr.map((e,i)=>( 

<div key={i}  className='bg-white text-black p-6 rounded-xl flex-wrap shadow-lg border
 border-gray-200 hover:shadow-xl hover:translate-y-1 
 transition duration-300'>

<h2 className='text-xl font-bold text-blue-950 text-center mb-6'>
  {e}</h2>

<div className='flex justify-center gap-3'>
  
<button className = "bg-orange-600 text-white px-5 py-2 rounded-md hover:bg-green-700" onClick={()=>handleUpdate(i)}>Update</button>

<button className ="bg-red-700 text-white px-5 py-2 rounded-md hover:bg-green-800" onClick={()=>handledelete(i)}>Delete</button>

</div>
</div>
    ))}

     <div className='max-w-5xl mx-auto flex  justify-center mt-8'>

    <button className="bg-blue-600 p-3 text-white px-8 rounded-lg hover:bg-blue-800 shadow-md" onClick={handleClick}>Click to Add</button>


     </div>

    </div>

    </>
   
  )
}

export default Array