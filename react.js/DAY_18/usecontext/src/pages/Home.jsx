import { useContext, useState } from "react"

const Home = () => {

    const {Theme} = useContext(Theme.Provided)
    const [theme,setTheme] = useState(true)

  return (
    <>
    
    <div className={!theme? "bg-blue-900 p-2 h-100 flex ":"bg-white flex h-100 p-2" } >
        <div>Home</div>
   
    <p>{setTheme}</p>

    </div>
    </>
  )
}

export default Home