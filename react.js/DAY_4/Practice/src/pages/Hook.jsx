import {useNavigate} from "react-router-dom"


const Hook = () => {
    const navigate = useNavigate()
    

    const back = () => {
        navigate(-1)
    }

    const forward = () => {
        navigate("/Register")


    }

  return (
    <>
    <div className="flex gap-10 justify-center items-center mt-50">

    <div className="">
        <button className="bg-blue-900 text-white p-5 w-20 rounded " onClick={back} >back</button>
    </div>

    <div className="">
        <button className="bg-red-900 text-white p-5 w-20 rounded text-center" onClick={forward} >forward</button>
    </div>

    </div>
    </>
  )
}

export default Hook