import { Link } from "react-router";
import { useContext } from "react";
import Storecontext from "../Scriptsdata/Storecontext";
function ArticleTwo(){

     let {orders,addto,addtomini}=useContext(Storecontext);
    let amount = orders.reduce((acc, ele) => { return acc + ele.price;}, 0);

     1


    return(
        <>
        {/* whitlist */}
        <div className="flex flex-row gap-3 ml-1  ">


           <div className="  flex flex-row  h-20 w-76  rounded-2xl bg-violet-200 justify-between  items-center">
              <div className=" flex flex-row gap-2">
                <div className=" rounded-full h-11 w-11  bg-violet-300 ml-3">
                    <h1 className="font-bold text-3xl  text-center ">👜</h1>
                </div>
                <div className="ml-3 ">
                    <h1 className="text-base font-bold">{orders.length}</h1>
                    <h1 className="text-base">Total order</h1>
                </div>
              </div>

              <div className="rounded-full mr-3  bg-violet-300 h-10 w-10">
                 <Link  className=" text-3xl font-bold text-center"  to="/myorder"> {"->"}</Link>
              </div>
           </div>
           
           <div className="  flex flex-row  h-20 w-76  rounded-2xl bg-pink-400 justify-between  items-center">
              <div className=" flex flex-row gap-2">
                <div className=" rounded-full h-11 w-11  bg-pink-300 ml-3 ">
                    <h1 className="font-bold text-3xl  text-center ">❤️</h1>
                </div>
                <div className="ml-3 ">
                    <h1 className="text-base font-bold">{addto.length}</h1>
                    <h1 className="text-base">Whislist Items</h1>
                </div>
              </div>

              <div className="rounded-full mr-3  bg-pink-300 h-10 w-10">
                 <Link  className=" text-3xl font-bold text-center"  to="/mywhishlist"> {"->"}</Link>
              </div>
           </div>

           
           <div className="  flex flex-row  h-20 w-76  rounded-2xl bg-green-300 justify-between  items-center">
              <div className=" flex flex-row gap-2">
                <div className=" rounded-full h-11 w-11  bg-green-200 ml-3">
                    <h1 className="font-bold text-3xl  text-center ">⭐</h1>
                </div>
                <div className="ml-3 ">
                    <h1 className="text-base font-bold">{addto.length}</h1>
                    <h1 className="text-base">Cart</h1>
                </div>
              </div>

              <div className="rounded-full mr-3  bg-green-200 h-10 w-10">
                <Link  className=" text-3xl font-bold text-center"  to="/myorder"> {"->"}</Link>
              </div>
           </div>

           
           <div className="  flex flex-row  h-20 w-76  rounded-2xl bg-blue-300 justify-between  items-center">
              <div className=" flex flex-row gap-2">
                <div className=" rounded-full h-11 w-11  bg-blue-200 ml-3 ">
                    <h1 className="font-bold text-3xl  text-center ">💳</h1>
                </div>
                <div className="ml-3 ">
                    <h1 className="text-base font-bold">${amount}</h1>
                    <h1 className="text-base">Total Spend</h1>
                </div>
              </div>

              <div className="rounded-full mr-3  bg-blue-200 h-10 w-10">
                <Link  className=" text-3xl font-bold text-center"  to="/myorder"> {"->"}</Link>
              </div>
           </div>

         


        </div>
        </>
    )
}
export default ArticleTwo;