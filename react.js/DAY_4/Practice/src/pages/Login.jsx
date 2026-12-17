import React from 'react'
import Hook from "../pages/Hook";

const Login = () => {
  return (
    <>
    <Hook/>
   <div>
     <div>Login</div>
    <div>
      <form  >
            <input type="text" name = "UserName " placeholder = "Enter the UserName" require />
      </form>
    </div>
   </div>
    </>
  )
}

export default Login