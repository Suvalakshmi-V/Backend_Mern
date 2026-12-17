import React from 'react'
import { useLocation } from "react-router-dom";

const Register = () => {
  const location =useLocation() 
  console.log(location.pathname)

  return (
    <>
    <h1 className={location.pathname==="/home" ? "text-yellow-900":""}>saritha</h1>
    </>
  )
}

export default Register