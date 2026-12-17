import { useState } from "react"


const Product = () => {

    const[product,setProduct] = useState([])

   const  fetchProcess = async () =>{
  
     try{
 
       const fetchApi  = await fetch("https://dummyjson.com/carts")
       const changeData = await fetchApi.json()
       const key = Object.keys(changeData).find((e) => Array.isArray(changeData[e]))
       setProduct(changeData[key]) 
       

     }

    catch(error){

    }

}


  return (
   <>
   
   <div>

       {product}   

   </div>
   
   
   </>
  )
}

export default Product