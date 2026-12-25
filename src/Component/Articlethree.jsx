import { NavLink } from "react-router";

function Articlethree(){
    return (
        <>
         <article className=" rounded-2xl  shadow-md shadow-grey-200 w-200 border border-gray-50 h-31 ">

             <h1 className=" tex-md m-2 border-b  "> <span> ⚡ </span>Quick Links</h1>
             
             <div className=" flex fle-row gap-3 justify-between ">

               <NavLink to="/products"> <div className=" rounded-xl  bg-violet-300 shadow-md shadow-violet-200 text-center h-18 m-1 w-40 ">
                    <h1>🛍️</h1>
                    <h1 className="  text-md font-black">
                        Continue Shopping
                    </h1>
                </div></NavLink>

                <div className=" rounded-2xl  bg-violet-300 h-18 m-1 text-center w-40 shadow-md shadow-violet-200">
                    <h1>🎧</h1>
                    <h1 className="  text-md font-black">
                        HELP
                    </h1>
                </div>


                <div className=" rounded-2xl  bg-violet-300 text-center h-18 m-1 w-40 shadow-md shadow-violet-200">
                    <h1>📍</h1>
                    <h1 className="  text-md font-black">
                        Manage Address
                    </h1>
                </div>

                <div className=" rounded-2xl  text-center bg-violet-300 h-18 m-1 w-40 shadow-md shadow-violet-200">
                    <h1 className=" ">⚙️</h1>
                    <h1 className="  text-md font-black">
                        Accounting Setting
                    </h1>
                </div>
             </div>

             
         </article>

        </>
    )
}
export default Articlethree;