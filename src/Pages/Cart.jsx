import { useContext } from "react";
import { Link } from "react-router";

import Navbar from "../Component/Navbar";
import Storecontext from "../Scriptsdata/Storecontext";

function Cart(){
    let {orders,addto,addtomini}=useContext(Storecontext);

    return(
        <>
         <Navbar/>
           <article className=" mt-2    mb-3 w-full"> 
                    <div>
                         <h1 className="font-black text-3xl ml-4 font-sans">CART</h1>
                    </div>
                       <div className="grid grid-cols-5 place-items-center">
                        {
                            addto && addto.map((ele)=>(
                            <Link key={ele.id} >
                            <div className=" h-90  w-70 rounded-xl m-1  shadow-gray-400 shadow-md mb-2">
                            <div>
                                <img className="w-full  h-54 border-b rounded-t-xl " src={ele.image}></img>
                            </div>
                             <div className=" m-3">
                               <h1 className=" font-black text-[15px]">{ele.name}</h1>
                               <div className=" flex   justify-between">
                                <p className="text-xl text-red-500 font-bold">${ele.price}</p>
                                <p className="text-xl font-black">{ele.rating}</p>
                               </div>
                               <div className="flex gap-2">
                                <button className="text-center mt-3  w-full border rounded-2xl  font-black bg-red-500 "> Order </button>
                                <button className="text-center mt-3  w-full border rounded-2xl  font-black bg-green-500 " onClick={()=> addtomini(ele.id)}> Remove </button>
                               </div>
                               <p className="text-center font-bold">Click...</p>
                            </div>
                        </div> 
                            </Link>
                            ))
                        }
                        
                    </div>     
                </article>


        
        </>
    )
}

export default Cart;