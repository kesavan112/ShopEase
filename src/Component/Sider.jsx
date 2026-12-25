
import {NavLink,Link} from "react-router";
function Sider(){
     return(
        <>
        <div className="bg-blue-300 ml-5 h-154 w-60 mt-2 rounded-2xl flex items-center flex-col justify-center  ">
            <NavLink className=" text-center h-10 w-40 m-2 rounded-2xl shadow-md shadow-fuchsia-50 font-bold text-white" to="/">Dashboard</NavLink>
            <NavLink to="/myorder" className="  text-center h-10 w-40 m-2 rounded-2xl shadow-md shadow-fuchsia-50 font-bold text-white">My Orders</NavLink>
            <NavLink to="/mycart" className="  text-center h-10 w-40 m-2 rounded-2xl shadow-md shadow-fuchsia-50 font-bold text-white">My cart</NavLink>
            <NavLink className="  text-center h-10 w-40 m-2 rounded-2xl shadow-md shadow-fuchsia-50 font-bold text-white" to="/mywhishlist">My WhisList</NavLink>
            <NavLink to="/products" className="text-center h-10 w-40 m-2 rounded-2xl shadow-md shadow-fuchsia-50 font-bold text-white">Products</NavLink>
            <NavLink to="/profile" className="  text-center h-10 w-40 m-2 rounded-2xl shadow-md shadow-fuchsia-50 font-bold text-white">Profile</NavLink>
            <NavLink to="/setting" className="  text-center h-10 w-40 m-2 rounded-2xl shadow-md shadow-fuchsia-50 font-bold text-white">Setting</NavLink>
            <NavLink to="/Logout" className="  text-center h-10 w-40 m-2 rounded-2xl shadow-md shadow-fuchsia-50 font-bold text-white">Logout</NavLink>

            <div className="  m-2  bg-violet-600 flex flex-col gap-4 w-57 h-51 rounded-2xl items-center">
                 <div>
                    <img src=" gift2.jpg"  rel="Image not  found" className=" h-16 w-20 m-1 rounded-xl"/>
                 </div>
                 <div>
                    <h1 className=" font-bold ">Special Offer!</h1>
                 </div>

                 <div >
                    <h1> Get {20}% <span className="font-bold md-2">OFFER</span></h1>
                      
                      {/* link  */}
                      <Link  to="/products"><div className="w-20 text-center bg-blue-700 rounded-2xl">ShopNow</div></Link>
                 </div>
            </div>
            
        </div>
        </>
     )
}
export default Sider;