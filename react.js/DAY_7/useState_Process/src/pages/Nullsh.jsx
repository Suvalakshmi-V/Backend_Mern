import React from 'react'

const Nullsh = () => {
    const [nullsh,SetNullsh]=useState()
    const handleClick = ()=>{
        SetNullsh(undefined)
    }
  return (
   <>
   <div className = "bg-red-500">
    <h1>{nullsh??"react"}</h1>
    <button onClick=  {handleClick}>Click</button>
    </div>
    
    </>
  )
}

export default Nullsh