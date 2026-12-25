import { Link } from "react-router";
import { useContext } from "react";
import Storecontext from "../Scriptsdata/Storecontext";
function OrderDetails(){

   let{orders,addtomini,addto,addtowhi}=useContext(Storecontext);

const latestFive = orders.toReversed().slice(0, 6);
     return(
        <>
         <div className=" bg-white border-gray-200 h-55   border w-180 rounded-xl shadow-md shadow-blue-100">
            <div className=" flex f justify-between ">
                 <div className=" ml-2">
                    <h1> Recent Orders</h1>
               
                 </div>
                 <div className="mr-5">
                    <h1>View ALL</h1>
                    </div> 
     
            </div>
            <hr className=" w-176 ml-2"/>
            <div className=" ml-2 w-175   mt-2 ">

                <table className="w-full" >
                   <thead className=" text-c">
                     <tr className=" bg-amber-200  ">
                        <th className="">Order Id</th>
                        <th className="">Date</th>
                        <th>Total Amount</th>
                        <th>Status</th>
                     </tr>
                   </thead>
                   <tbody className=" text-center">

                     {
                        latestFive && latestFive.map((ele)=>(
                            <tr className="  border-b  border-gray-300" key={ele.id}>
                                    <td className=" font-black">{ele.id}</td>
                                    <td className="font-black">${ele.price}</td>
                                    <td className="font-bold">⭐{ele.rating}</td>
                              </tr>

                        ))
                   }
                   </tbody>
                </table>
            </div>         
         </div> 

    

        </>
     )
}
export default OrderDetails;