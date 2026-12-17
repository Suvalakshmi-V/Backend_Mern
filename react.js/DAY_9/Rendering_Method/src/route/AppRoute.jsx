import { Route, Routes } from "react-router-dom"
import Product from "../pages/Products"
import ProductListing from "../pages/productlisting"
import HooksProcess from "../pages/HooksProcess"
import Rendering from "../pages/Rendering"

import NavBar from "../components/NavBar"



const AppRoute = () => {
  return (
    <>
    <NavBar/>
    <Routes>
       <Route path="/" element={<Products/>} />
       <Route path="/productlisting" element={<ProductListing/>} />
       <Route path="/hooks" element={<HooksProcess/>} />
       <Route path="/rendering" element={<Rendering/>} />
      
       
    </Routes>
    </>
  )
}

export default AppRoute