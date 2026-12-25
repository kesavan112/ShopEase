import { useContext } from "react"
import Navbar from "../Component/Navbar"
import Storecontext from "../Scriptsdata/Storecontext"
import { Link } from "react-router";

function MyWhishList(){

    const today = new Date();
     const indianDate = today.toLocaleDateString('en-IN'); 

    let{orders,addtomini,addto,addtowhi,register}=useContext(Storecontext);
    return(
        <>
        <Navbar/>
         <article className=" mt-2    mb-3 w-full"> 
                    <div>
                         <h1 className="font-black text-3xl ml-4 font-sans">WHISLIST</h1>
                    </div>
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))]   place-items-center">{
                         addtowhi && addtowhi.map((ele)=>(
                             <Link key={ele.id} to={`/details/${ele.id}`}>
                            <div className=" h-90  w-70 rounded-xl m-1  shadow-gray-400 shadow-md mb-2">
                            <div>
                                <img className="w-full  h-49 border-b rounded-t-xl " src={ele.image}></img>
                            </div>
                             <div className=" m-3">
                               <h1 className=" font-black text-xl">{ele.name}</h1>
                               <div className=" flex   justify-between">
                                <p className="text-xl font-black text-emerald-500 ">$ {ele.price}</p>
                                <p className="text-xl font-black text-red-500">{ele.rating}</p>
                               </div>
                               <div className="flex  gap-5 justify-center">
                                 <button className="text-center mt-3  w-full bg-amber-300 border rounded-2xl  font-black  "> Order </button>
                               </div>
                               <h1 className=" text-center font-black">OFFER CLOSES:<span className=" text-[10px]">{indianDate}</span></h1>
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
export default MyWhishList