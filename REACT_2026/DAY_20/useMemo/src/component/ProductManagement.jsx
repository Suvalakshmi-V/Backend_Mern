import { useState,useEffect,useMemo } from "react";

const ProductManagement = () => {



    const [products, setProducts] = useState([])
    const [total,setTotal] = useState(0)
    const [theme, setTheme] = useState(false)
    const [search, setSearch] = useState("")
    const [category,setCategory] = useState("")

     const getDatas = async () => {
          try {
              const fetchApi = await fetch("https://dummyjson.com/products")
              const changeJson = await fetchApi.json()
              const key = Object.keys(changeJson).find((e) => Array.isArray(changeJson[e]))
            
              setProducts(changeJson[key])
    
              
          } catch (error) {
              
              console.log(error);
                  
          }
      }  
    
        useEffect(() => {
         getDatas()
        }, [])
    
    
    const uniqueCat = useMemo(() => {
        
        const duplicateRemove = [... new Set(products.map((e) => e.category))]
        
        return duplicateRemove


    },[products])

    
     const computedData = useMemo(() => {
    
          let copy = [...products]   
             
           copy = copy.filter((e, i) => e.title.toLowerCase().includes(search.toLocaleLowerCase()))
           
         if (category) {

               copy = copy.filter((e)=>e.category == category)

           }
         
         return  copy  
            
        },[products,search,category])


  return (
    <>

      <div>
              {theme?"Dark":"Light"}
          </div>
          
          <button onClick={()=>setTheme((p)=>!p)}>Theme Chnage</button>
          <div>
              
              <input type="text" placeholder="Search" onChange={(e) => setSearch(e.target.value)} />
              <select onChange={(e)=>setCategory(e.target.value)}>
                  <option value="">Select One</option>
                  {uniqueCat.map((e, i) => (
                      <option value={e} key={i}>{ e } </option>
                  ))}
              </select>
              {computedData.map((e) => (
                  <div key={e.id}>
                      <h3>{e.title}</h3>
                      <p>{e.price}</p>
                      <p>{e.category }</p>
                  </div>
              ))}
          </div>
    </>
  );
};


export default ProductManagement