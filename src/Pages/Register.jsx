import { useState } from "react";
import { NavLink, useNavigate } from "react-router";

function Register({setregister}) {
    
  
  let navigate=useNavigate();

   function generate(){
    let s= Math.floor(Math.random() * 100) + 1+""+Date.now();
    return s;
  }
  let[obj,setobj]=useState({id:generate(),firstname:"",lastname:"" ,email:"",password:""});
 
  function handle(e){
       e.preventDefault();
       setregister(obj);
     navigate("/dashboard");
     
  }
  return (
    <>
      
    <div className="h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-blue-100 w-full max-w-md p-6 rounded-2xl shadow-md">
        <div className="text-center">
          <h1 className="font-black text-3xl text-blue-500">ShopEase</h1>
          <h2 className="text-2xl font-bold text-black mt-2">Register</h2>
        </div>

        <form  className="mt-5 flex flex-col gap-3" onSubmit={handle}>
          <div className="flex gap-3">
            <input
              type="text"
              name="firstname"
              className="border border-black w-1/2 h-10 px-3 rounded-2xl font-black bg-white"
              placeholder="First Name" value={obj.firstname}
              onChange={(e)=>{setobj({...obj,[e.target.name]:e.target.value})}}
            />
            <input
              type="text"
              name="lastname"
              className="border border-black w-1/2 h-10 px-3 rounded-2xl font-black  bg-white"
              placeholder="Last Name"
              onChange={(e)=>{setobj({...obj,[e.target.name]:e.target.value})}}
            />
          </div>

          <input
            type="email"
            name="email"
            className="border border-black w-full h-10 px-3 rounded-2xl font-black  bg-white"
            placeholder="Enter Email" value={obj.email}
            onChange={(e)=>{setobj({...obj,[e.target.name]:e.target.value})}}
          />

          <input
            type="password"
            name="password"
            className="border border-black w-full h-10 px-3 rounded-2xl font-black  bg-white"
            placeholder="Enter Password" value={obj.password} 
            onChange={(e)=>{setobj({...obj,[e.target.name]:e.target.value})}}
          />

           <p className="text-sm text-center mt">
            Already have Account? <NavLink className="font-black  cursor-pointer" to="/login">Login</NavLink>
          </p>

          <button
            type="submit"
            className="mt-1 w-full h-10 rounded-2xl bg-white font-black"
          >
            Register
          </button>
        </form>

        
      </div>
    </div>
    </>
  );
}

export default Register;
