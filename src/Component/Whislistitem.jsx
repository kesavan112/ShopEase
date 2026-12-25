import { Link } from "react-router";
import { useContext } from "react";
import Storecontext from "../Scriptsdata/Storecontext";
function Whislistitem(){

  let{orders,addtomini,addto,addtowhi}=useContext(Storecontext);

   const latestFive = addtowhi.toReversed().slice(0, 3);

   return (
    <>
    <div className="  h-55  bg-white border-gray-200 border  shadow-md shadow-blue-100   w-lg rounded-2xl">
        <h1 className=" text-[15px] ml-2 ">WhistlistItems</h1>
        <hr className=" ml-1 w-125" />
     <div className=" flex flex-row gap-2 justify-around ">
      {
         latestFive && latestFive .map((ele)=>(
           <div className="shadow-md shadow-gray-300 text-center  rounded-2xl w-35 mt-1/2 ml-1 mr-1 h-48 ">
           <div className="h-20 border-b text-center mt-1  w-30"> 
              <img className=" h-20 w-30" src={ele.image}></img>
            </div>
           <div className=" ">
             
            <h1 className=" text-[8px] w-30 text-center font-bold">{ele.name}</h1>
            <h1 className=" text-[15px] font-bold">${ele.price}</h1>
            <h1 className=" text-[15px] font-bold">{ele.rating}</h1>
           </div>
           <div>
            <button className=" bg-amber-300 rounded-2xl text-center h-5 w-23">Order Now</button>
           </div>
          </div>  

         ))

      }
      
     </div>
     </div>
    
    </>
   )
}
export default Whislistitem