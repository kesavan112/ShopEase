import { useState } from "react";
import { NavLink, useNavigate } from "react-router"

function Login(){

 let navigate=useNavigate();
 let [obj,setobj]=useState({email:"",password:""});
  function handle(e){
    e.preventDefault();
     if(obj.email=="kesavanmk01@gmail.com" && obj.password=="123456789"){
            navigate("/dashboard");
     }
     else{
      console.log("please enter crct credential")
     }
     
  }
    return (
        <>
          <div className=" h-screen flex items-center justify-center  ">
               <div className="bg-blue-100 w-106 p-8 rounded-2xl shadow-md ">
                   <div className="w-full">


      <div className="text-center mb-6">
        <h1 className=" font-bold text-3xl text-blue-400">ShopEase</h1>
        <h1 className="font-black text-xl mt-2">Login</h1>
      </div>

      <div>
        <form className="flex flex-col gap-4" onSubmit={handle}>
          <input 
            type="email" 
            placeholder="Enter Email" 
            name="email"
            value={obj.email}
            className="p-2 border border-gray-300 rounded-2xl font-black bg-white"
            onChange={(e)=>{setobj({...obj,[e.target.name]:e.target.value})}}
          />
          <input 
            type="password" 
            placeholder="password" 
            name="password"
            value={obj.password}
            className="p-2 border border-gray-300 rounded-2xl font-black bg-white"
            onChange={(e)=>{setobj({...obj,[e.target.name]:e.target.value})}}
          />

          <p className="text-sm text-center">
            Don't have an account? <NavLink className="font-black" to="/register">Register</NavLink>
          </p>
          
          <button  type="submit" className="bg-white font-black  h-10 w-full rounded-2xl">
            Login
          </button>
        </form>
      </div>
    </div>
  </div>
</div>

        
        
        </>
    )
}
export default Login