import { useContext } from "react";
import { Link } from "react-router";
import Navbar from "../Component/Navbar";

import Storecontext from "../Scriptsdata/Storecontext";

function MyOrder(){
        let {orders,addto,addtomini,register} =useContext(Storecontext);
        
    return(
        <>
        <Navbar/>
        
          <article className=" mt-2    mb-3 w-full"> 
                    <div>
                         <h1 className="font-black text-3xl ml-4 font-sans">ORDERS</h1>
                    </div>


                <div className="grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))]   place-items-center " >
                   {
                   orders && orders.map((ele)=>(
                     <Link to={`/details/${ele.id}`} key={ele.id}>
                        
                              <div className=" h-90  w-70 rounded-xl m-1  shadow-gray-400 shadow-md mb-2">
                             <div>
                                <img className="w-full  h-49  border-b rounded-t-xl " src={ele.image} rel={ele.name}></img>
                            </div>
                             <div className=" m-3">
                               <h1 className=" font-black text-[16px]"> {ele.name}</h1>
                               <div className=" flex   justify-between">
                                <p className="text-[17px] font-semibold text-cyan-300"> ${ele.price}</p>
                                <p className="text-[17px] font-semibold text-green-400 ">{ele.rating}</p>
                               </div>
                               <div className="flex  gap-5 justify-center">
                                <h1 className="text-center mt-3   w-30 border rounded-2xl  font-black  bg-yellow-300">Delivery  </h1>
                                 <button className="text-center mt-3  w-30 border rounded-2xl  font-black bg-red-500 "> Order </button>
                               </div>
                               <h1 className=" text-center font-black"><span>ARRIVING DATE:</span></h1>
                               <p className="text-center font-bold">Click.. </p>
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
export default MyOrder;