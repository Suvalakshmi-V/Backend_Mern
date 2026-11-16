

const Product = () => {
    const Products = {id:2367, name : "IPhone 16-Pro",
        price : 102099 , brand : "IPhone",
        category : "Eletronics"
    }
  return (
    <>
    <div>
        <h1>Project Details Using Object</h1>
        
        <h1 className = "">Product Name: {Products.name}</h1>
        <h1>Brand: {Products.brand}</h1>
        <h1>Category: {Products.category}</h1>
        <h1>Id: {Products.id}</h1>
        <h1>Original Price : ${Products.price}</h1>
        <h1><b>${Products.price*0.9}</b></h1>
        
        
        
    </div>
    </>
  )
}

export default Product