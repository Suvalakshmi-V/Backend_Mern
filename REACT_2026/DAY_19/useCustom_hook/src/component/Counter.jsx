import { useEffect, useState } from "react"

const Fetchdata = () => {

 const [showData,setShowData ] = useState([])

 const {saveData} = useFetchData ("https://dummyjson.com/posts")


 useEffect(()=>{
    setShowData(saveData.posts || [] )
 },[saveData])

return (
    <>
    
    <div>
        {saveData.map((e)=>(

<div key = {e.id}>
    <h1>{e.title}</h1>
    <h2>{e.body}</h2>

</div>

        ))}
    </div>

    </>
)

}
export default Fetchdata    