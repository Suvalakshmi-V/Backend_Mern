
const Login = () => {
  return (
    <>
    <div >
      <form className="bg-green-100 flex gap- p-10 h-100 justify-between text-center ">

   <input  className=" font-bold break-after-left gap-20" type="text" placeholder="Enter the  Name" />
   <b></b>
   <input className=" font-bold break-after-left gap-20" type="email" placeholder="Enter the Email" />
   <input type="password" placeholder="Enter the Pasword" />


      </form>
    </div>
    </>
  )
}

export default Login