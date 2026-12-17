import { useState,useEffect,useMemo, useCallback } from "react";

const ProductManagement = () => {



    const [products, setProducts] = useState([])
    // const [total,setTotal] = useState(0)
    const [theme, setTheme] = useState(false)
    const [search, setSearch] = useState("")
    const [category,setCategory] = useState("")
    const [sortPrice,setSortPrice] = useState(0)

    const [cart,setCart] = useState([])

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
    
          let searchProduct = [...products]   
             
           searchProduct = searchProduct.filter((e, i) => e.title.toLowerCase().includes(search.toLocaleLowerCase()))
           
         if (category) {

               searchProduct = searchProduct.filter((e)=>e.category == category)

           }

           if(sortPrice == "low"){
            searchProduct = [...searchProduct].sort((a,b)=> a.price - b.price)
           }
           if(sortPrice == "high"){
            searchProduct = [...searchProduct].sort((a,b)=> b.price - a.price)
           }

          
         
         return  searchProduct  
            
        },[products,search,category,sortPrice])

        const addtocart = useCallback((product)=>{

            setCart((p)=>[...p,product])

        })

        const totalCart = useMemo (()=>{

            return cart.length
        },[cart])

        const buyNow = (id) =>{
            alert("Product Purchased Successfully")

            setCart((p)=>p.filter((e,i)=>i !== id))
        }


  return (
    <>

      <div className={theme ? "bg-black text-white min-h-screen p-5" : "bg-white text-black min-h-screen p-5"}>
              

             

              <h2>Cart count : {totalCart}</h2>

              <h3>{theme?"Dark":"Light"}</h3>
          </div>
          
          <button onClick={()=>setTheme((p)=>!p)}>Theme Change</button>
          <div>
              
              <input type="text" placeholder="Search" onChange={(e) => setSearch(e.target.value)} />

              <select onChange={(e)=>setCategory(e.target.value)}>

                  <option value="">Select One</option>
                  {uniqueCat.map((e, i) => (
                      <option value={e} key={i}>{ e } </option>
                  ))}
              </select>

             <select value={sortPrice}  onChange={(e) => setSortPrice(e.target.value)} >

                <option value="">Search by Price</option>
                <option value="low">Low To High</option>
                <option value="high">High To Low</option>

            </select>

              {computedData.length === 0?(<p>No data Available</p>):(computedData.map((e) => (
                  <div key={e.id}>
                      <h3>{e.title}</h3>
                      <p>{e.price}</p>
                      <p>{e.category }</p>
                      <button onClick = {() =>addtocart(e)} >
                        Add to Cart
                      </button>

                      <div>
                        <h2>My Carts</h2>
                         
                         <h3>Total cart Items : {totalCart}</h3>

                         {cart.length === 0 ? (<p>Your Cart is Empty</p>) :
                         (cart.map((e,i)=>(
                            <div key={i}>

                                <h3>{e.title}</h3>

                                <p>price : ${e.price}</p>

                                <p>Category :{e.category}</p>

                                <button Onclick = {()=>buyNow(i)}>Buy Now</button>

                            </div>
                         )))}
                      </div>
                  </div>
              )))}
          </div>
    </>
  );
};


export default ProductManagement