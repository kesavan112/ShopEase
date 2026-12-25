import { data, Link, NavLink, useParams } from "react-router";
import Navbar from "../Component/Navbar";
import useFetch from "../Scriptsdata/useFetch";
function Product(){  
          
     let{value}=useParams();
     let m=value;
    

    let[datas,error,load]=useFetch("https://dummyjson.com/products?limit=194");
     let cdatas = value? datas?.products?.filter((ele) => ele.category === value)
                                 : datas?.products;

    return (
        <>
          <div className=" w-screen overflow-auto min-h-screen" >
            <Navbar/>

            <main className=" flex  flex-row   gap-2  m-1">
                <aside className="h-170 w-50  rounded-2xl bg-gray-100 border-gray-400 shadow-md shadow-gray-300 flex  gap-1 text-center flex-col items-center">
                      <div>
                        <h1 className="  font-black">Categories</h1>
                    </div>
                     <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                        <NavLink to="beauty">Beauty</NavLink>
                     </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                         <NavLink to="fragrances">Fragrances</NavLink>  
                    </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                     <NavLink to="furniture">Furniture</NavLink>  
                    </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                    <NavLink to="groceries">Groceries</NavLink>  
                    </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                    <NavLink to="home-decoration">Home Decoration</NavLink>  
                    </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                    <NavLink to="kitchen-accessories">Kitchen Accessories</NavLink>  
                    </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                   <NavLink to="laptops">Laptops</NavLink>  
                    </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                    <NavLink to="mens-shirts">Men's Shirts</NavLink>  
                    </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                   <NavLink to="mens-shoes">Men's Shoes</NavLink>  
                    </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                    <NavLink to="mens-watches">Men's Watches</NavLink>  
                    </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                   <NavLink to="mobile-accessories">Mobile Accessories</NavLink>  
                    </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                   <NavLink to="motorcycle">Motorcycle</NavLink>  
                    </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                   <NavLink to="skin-care">Skin Care</NavLink>  
                    </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                   <NavLink to="smartphones">Smartphones</NavLink>  
                    </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                    <NavLink to="sports-accessories">Sports Accessories</NavLink>  
                    </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                   <NavLink to="sunglasses">Sunglasses</NavLink>  
                    </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                   <NavLink to="tablets">Tablets</NavLink>  
                    </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                    <NavLink to="vehicle">Vehicle</NavLink>  
                    </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                    <NavLink to="womens-bags">Women's Bags</NavLink>  
                    </div>
                     <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                    <NavLink to="womens-jewellery">Women's Jewellery</NavLink>  
                    </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                    <NavLink to="womens-shoes">Women's Shoes</NavLink>  
                    </div>
                    <div className="w-47 border rounded-2xl shadow-md shadow-gray-400 font-mono">
                    <NavLink to="womens-watches">Women's Watches</NavLink>  
                    </div>
                    

                </aside>

                <article className=" mt-2  w-7xl  mb-3"> 
                    <div>
                         <h1 className="font-black text-md ml-2 font-sans">{value} Product</h1>
                            {
                            load && <p className="p-2 text-md font-semibold"> Loading products...</p>
                            }
                            {
                            error && <p className="p-2 text-md">Failed to fetch products...</p>
                            }
                    </div>
 
                      
                    


                    <div className="grid   grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))]  gap-2 place-items-center overflow-y-auto ">
                           {
                                cdatas && cdatas.map((ele)=>(
                                    <Link key={ele.id} to={`/details/${ele.id}`}>
                                    <div className=" h-60  w-59 rounded-xl m-1  shadow-gray-400 shadow-md mb-2">
                                        <div>
                                            <img className="w-full  h-40 border-b  rounded-t-xl " src={ele.thumbnail} rel={ele.title}></img>
                                        </div>
                                            <div className=" m-1 h-auto">
                                              
                                            <div className="  flex h-auto m-1 justify-between">
                                            <p className=" font-black">${ele.price}</p>
                                            <p className=""> ⭐ {ele.rating}</p>
                                            </div>
                                            
                                            <div className=" h-auto">
                                            <button className="text-center  w-full border rounded-2xl  font-black  "> ADD TO CART </button>
                                            <p className="text-center font-serif">To see more details..</p>
                                            </div>
                                            
                                      </div>
                                  </div>
                              </Link>
                                ))

                           }





                        
                       
                    </div>     

                    
                </article>
            </main>
            
          </div>
          
        </>
    )
}
export default Product;