import { useContext } from "react";
import Articlefour from "../Component/Articlefour";
import Articleone from "../Component/Articleone";
import Articlethree from "../Component/Articlethree";
import ArticleTwo from "../Component/ArticleTwo";
import Navbar from "../Component/Navbar";
import OrderDetails from "../Component/OrderDetails";
import Sider from "../Component/Sider";
import Whislistitem from "../Component/Whislistitem";
import Storecontext from "../Scriptsdata/Storecontext";

function  Home(){

    
     return(
        <>
        <div>
            <Navbar/>
        </div>
        <div className=" flex flex-row gap-4">
            <Sider/>
       <div className=" flex flex-col gap-3">
            <Articleone/>
            <div className="mt-10">
                 <ArticleTwo/>
            </div>
           
            <div className=" flex flex-row  gap-4">
               <OrderDetails/>
               <Whislistitem/>
            </div>
            
            <div className="flex flex-row gap-2"> 
               <Articlethree/>
               <Articlefour/>
            </div>

       </div>
  
        </div>
    

        
        </>
     )
}
export default Home;