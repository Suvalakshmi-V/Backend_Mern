import { useState } from "react"


const ArrayObject = () => {

  const [productList,setProductList] = useState(
    [

    {product:"SumSung", price : 50000, storage :"64GB" },
    {product:"ViVo", price : 20000, storage :"120GB" },
    {product:"Redmi", price : 15000, storage :"100GB" },
    {product:"Realmi", price : 30000, storage :"62GB" },
    {product:"iPhone", price : 150000, storage :"164GB" },
    {product:"Moto", price : 13000, storage :"126GB" },

  ])

const handleUpdate =(update)=>{
  
  const copy = [...productList]

  setProductList((p)=>[...p].map((e,i)=> i == update? {...e,price:45000}: e))
    
}

const handleDelete = (del) =>{

const copy = [...productList]

const deletedata =copy.filter((e,i)=>i !==del)

setProductList(deletedata)

}

const handleAdd  = () =>{
    
    const copy = [...productList]

    copy.push({product:"Apple",price :50000,storage:"84GB"})

    setProductList(copy)
}

  return (
  <>

  <div className="bg-purple-950 min-h-screen grid grid-cols-1
   md:grid-cols-2 lg:grid-cols-3 gap-8 p-10  
  ">

              {productList.map((e,i)=>(

   <div className="bg-white  flex flex-col rounded-2xl hover:shadow 
    hover:-translate-y-2 transition duration-500  shadow-lg gap-5 p-6 
    items-center" key={i} >

<div className="text-center space-y-3">
  
  <h1 className="text-2xl font-bold text-purple-900">{e.product}</h1>
  <h3 className="text-xl font-semibold text-amber-800">$.{e.price}</h3>
  <p className="text-gray-500 text-lg font-bold">{e.storage}</p>
  
</div>

  <div className="flex gap-5 w-full">

  <button className = "bg-yellow-700 hover:bg-yellow-400 text-white rounded-lg p-3 w-full" 
  onClick={()=>handleUpdate(i)}>Update</button>

  <button className="bg-yellow-700 hover:bg-yellow-300 text-white rounded-lg p-3 w-full "

  onClick={()=>handleDelete(i)}>Delete</button>

  </div>

 
  </div>

   ))}

   <button className="bg-black rounded w-30 p-3 font-medium text-white" onClick={handleAdd}>Add Items</button>
    </div>
    </>
  )
}

export default ArrayObject