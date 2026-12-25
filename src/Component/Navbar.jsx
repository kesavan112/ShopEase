import { useRef } from "react";
import { NavLink,Link } from "react-router";
function Navbar(){

    let search=useRef({search:""});
    let email="";
    function handle(e){
       if(e.key==="Enter"){
          email=search.current.value;
          console.log(email);
       }
       
    }
    return(
        <>

        <div className=" flex  justify-between ml-5 mr-5 p-4 bg-white border-b border-b-blue-100  rounded-t-4xl">
         <div className="flex justify-between w-140">   
        <div> 
            <div>
             <h1 className="text-3xl text-blue-500 font-bold"><span>🛍️</span>ShopEase</h1>
         </div>
         </div>
         <div>
            <input  type="search"
             placeholder=" 🔍 search product..."
              ref={search}
             onKeyDown={handle}
             className=" w-80 h-8 bg-gray-400  rounded-3xl font-bold text-black pl-3"
            />
         </div>
        </div> 
         <div className="flex justify-evenly w-90"> 
            
        <NavLink to="/mycart" className=" border-l pl-2 text-blue-500 font-bold border-black">🛒</NavLink>
         <NavLink to="/products" className=" border-l pl-2 text-blue-500 font-bold border-black">Products</NavLink>
         <NavLink to="/myorder" className=" border-l pl-2 font-bold text-blue-500 border-black">order</NavLink>
         <NavLink to="/logout" className=" border-l pl-2 font-bold text-blue-500 border-black">LogOut <span className=" text-black "> ➜]</span></NavLink>
         </div>
         
         </div>
        </>
    )
}
export default Navbar;