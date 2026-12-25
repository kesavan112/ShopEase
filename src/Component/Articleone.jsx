import { NavLink, useNavigate } from "react-router";
import Storecontext from "../Scriptsdata/Storecontext";
import { useContext } from "react";
function Articleone(){
       let{orders,addtomini,addto,addtowhi,register} = useContext(Storecontext);

       let ft=register.firstname;
       let ch=ft.charAt(0).toUpperCase();
       let nav=useNavigate();
       function handle(){
           nav("/profile")
       }
    return(
        <>
         <div className=" flex h-30 mt-3  ">
 
          <div className="bg-violet-300 shadow-md shadow-gray-200  h-40 w-200 rounded-2xl pl-10 pt-3 ">
             <div className=" mt-2 mb-2">
                <h1 className="font-bold text-3xl">Welcome Back {register.firstname} ! 👋</h1>
             </div>
             <div>
                <h1 className=" text-red-600 font-bold"> Shop smarter,live better with Shop Ease</h1>
             </div>
             <div className=" pt-10">
                <NavLink to="/products"><button className="bg-blue-500 text-white font-bold rounded-2xl w-40 text-center"> continue Shoping{"->"}</button></NavLink>
             </div>
          </div>

          <div className="bg-blue-100 ml-3   h-40 w-110 rounded-2xl">
            
             <div className="flex flex-row mt-5">
                 <div className=" ml-3 rounded-full bg-blue-500 h-14 w-14 ">
                    <h1 className="text-center text-5xl font bold">{ch}</h1>
                 </div>
                 <div className=" ml-8">
                    <h1>{register.firstname}</h1>
                    <h2>{register.email}</h2>
                 </div>
             </div>
             <button className=" m-4 h-10 w-50 bg-blue-600 rounded-2xl" onClick={handle}>Edit Profile</button>
             
          </div>

        </div>
        </>
    )

}
export default Articleone;