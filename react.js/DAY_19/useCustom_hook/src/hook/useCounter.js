const { useState, useEffect } = require("react")

const useFetchData = (url ) =>{

const [saveData,setSaveData] = useState({})

const fetchdata = async ()=> {
    try {
        const res = await fetch(url)
        const changeData =  await res.JSON()
        setSaveData("changeData",changeData)

        const key = Object.keys(changeData).find((e)=> Array.isArray(changeData[e]))
        console.log('key',key)
        setSaveData(changeData[key])
    }catch(error){
        console.log(error)
    }
}
useEffect(()=>{
    fetchdata()
},[url])

return {saveData}

}
export default useFetchData