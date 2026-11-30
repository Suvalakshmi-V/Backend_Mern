import React, { useState } from 'react'

const Task3 = () => {
   
    const [total,setTotal] = useState(null)
    const [productData,setProdoctData] = useState(

       [
  { id: 101, name: "Laptop", price: 50000 },
  { id: 102, name: "Mouse", price: 500 },
  { id: 103, name: "Keyboard", price: 1500 },
  { id: 104, name: "Monitor", price: 12000 },
  { id: 105, name: "Headphone", price: 2000 }
]
    )

    const totalClick =()=>{

      const copy = [...productData]
      const total_value = copy.reduce((a,c)=>a+c.price,0)
      
      setTotal(total_value)
    }

    const filterData = productData.filter((e,i)=>e.price > 2000)
     

  return (
    <>
    
    <div className="bg-pink-200 min-h-screen grid grid-cols-1
   md:grid-cols-2 lg:grid-cols-3 gap-8 p-10  
  ">
   
   {productData.map((e,i)=>(

   <div className="bg-white  flex flex-col rounded-2xl hover:shadow 
    hover:-translate-y-2 transition duration-500  shadow-lg gap-5 p-6 
    items-center" key={i}>

<div className="text-center space-y-10" >

     <h2 className="text-2xl font-bold text-purple-900" >{e.id}</h2>
     <h1 className="text-4xl font-semibold text-amber-800" >{e.name}</h1>
     <h3 className="text-gray-500 text-xl font-bold" >$.{e.price}</h3>

</div>


   </div>
  

   ))}
 </div>

                <div className="text-center mt-10">

                    <h2 className="text-2xl font-bold">
                        Total Products: {productData.length}
                    </h2>

                    <h3 className="text-2xl font-bold text-purple-900 mt-3">
                        Total Price: {total === null ? 0 : `₹${total.toLocaleString("en-IN")}`}
                    </h3>

                    <button
                        className="bg-pink-900 rounded-lg px-6 py-3 mt-5 font-medium text-white"
                        onClick={totalClick}
                    >
                        Total Price
                    </button>

                </div>

                <h1 className="text-3xl font-bold text-center mt-10">
                    Products Above ₹2,000
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">

                    {filterData.map((e, i) => (

                        <div key={e.id} className="bg-white rounded-2xl shadow-lg p-6 text-center">

                            <h2 className="text-2xl font-bold">{e.name}</h2>

                            <h3 className="text-xl text-gray-500 mt-3">
                                ₹{e.price}
                            </h3>

                        </div>

                    ))}

                </div>
    
    </>
  )
}

export default Task3