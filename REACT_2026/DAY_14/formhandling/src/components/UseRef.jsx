import {useRef} from 'react'

const UseRef = () => {

    const MyRef = useRef("")
    let data = JSON.parse(localStorage.getItem("MyData")) || []
    const displayRef = useRef (null)
    const displayRefNew = useRef(null)
    const buttonText = useRef (null)
    


 const handleRef = () =>{

    const MyInput = MyRef.current.value

    if(MyInput == 5){
        displayRef.current.innerHTML = MyInput
    }

    data.push(MyInput)
    localStorage.setItem("MyData",JSON.stringify(data))
    
                                   
 }

 const handleClick = () =>{

   if(displayRefNew.current.style.display === "block"){
    displayRefNew.current.style.display = "none"
    buttonText.current.innerHTML = "show"
    
   }else {

    displayRefNew.current.style.display = "block"
    buttonText.current.innerHTML = "Hide"
   }

 }

  return (
    <>
     
     <div>

    <input type="text" onChange={handleRef} ref = {MyRef} />
    <p ref = {displayRef}></p>

    <div ref= {displayRefNew}  style={{backgroundColor:"blue",display:"block",color:"white",padding:"10px",
   
      width  :"100px",height:"100px" }} > Deployee </div>

    <button ref={buttonText} onClick={handleClick}>Hide</button>

    

     </div>
    
    </>
  )
}

export default UseRef