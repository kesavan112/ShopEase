import { useNavigate, useParams } from "react-router";
import useFetch from "../Scriptsdata/useFetch";
import Navbar from "../Component/Navbar";
import { useState } from "react";

function ProductCard({fctio,fctiol,fctionl}){

    let{id}=useParams();
   let navi=useNavigate();
    let[data,error,load]=useFetch(`https://dummyjson.com/products/${id}`);
    
     let[boo,setbool]=useState(false);
    function handle() {
    if (!data?.id) return;

    
    const newOrder = {
      id: data.id,
      image: data.thumbnail,
      name: data.title,
      price: data.price,
      brand: data.brand,
      rating: data.rating,
    };
    fctio((prevOrders) => [...prevOrders, newOrder]);
    alert("Order placed successfully!");
    // navi("/myorder");   
    }
    function handel(){
      if (!data?.id) return;
     
      const newOrder = {
      id: data.id,
      image: data.thumbnail,
      name: data.title,
      price: data.price,
      brand: data.brand,
      rating: data.rating,
    };
    fctiol((prevOrders) => [...prevOrders, newOrder]);
    alert("Add to Cart  successfully!");
    }
    
    function addwhi(){
        setbool(!boo)
         const newOrder = {
                  id: data.id,
                  image: data.thumbnail,
                  name: data.title,
                  price: data.price,
                  brand: data.brand,
                  rating: data.rating,
                };
          fctionl((prevOrders) => [...prevOrders, newOrder]);
          alert("add to cart!");

    }
  return(
    <>
       <Navbar/>
       <main className="flex flex-wrap  mt-4 "> 

           <div >
             <img className=" w-150 h-140 shadow-md ml-2 shadow-gray-400 rounded-2xl" src={data.thumbnail}></img>
           </div>

            {
            load==true ?(<p className="p-2 text-md font-semibold"> Loading products...</p>):(

              <article className=" ml-2 flex  flex-col gap-2">
                <div className=" flex justify-between"> 
                  <h1 className=" font-mono text-3xl  font-bold">Name: {data.title}</h1>
                  <button onClick={addwhi} className=" text-2xl">{
                        boo ?"❤️":" ♡"
                    }</button>
                  
                </div>
              
                
              <h1 className=" font-semibold">{data.brand}</h1>
              <div className="flex justify-between items-center  w-40">
                  <h1 className="font-bold text-2xl ">${data.price+200}</h1>
                  <h1 className="line-through">{data.price+1000}</h1>
                  
              </div>
              <p className="text-xl  font-mono w-170">{data.description}</p>
              { 
               data?.availabilityStatus === "In Stock" ? (<div>

                <p className="text-green-600 font-black text-xl mb-3">In Stock</p>
                 <div className="w-70 flex justify-between gap-3">
                   <button className="h-10 w-30 text-center rounded-2xl font-black bg-green-500"
                    onClick={handle}>
                    Order
                   </button>
                   <button className="h-10 w-30 text-center rounded-2xl font-black bg-red-500" onClick={handel}>ADD to cart</button>
                   </div>
               </div>
               ) : (<p className="text-red-600 font-black text-xl">Out Of Stock</p>)
               }
              <p className=" text-xl font-semibold">{data.warrantyInformation}</p>

              <p className=" text-md ">{data.returnPolicy}</p>
              <div className=" mt-5">
                <h1> Comments</h1>
                {
                  data?.reviews?.map((ele,index)=>(
                    <div key={index} className=" border-b ml-4 w-150">
                          
                          
                             <h1 className=" font-medium">Name {ele.reviewerName}</h1>
                             <div className="ml-5">
                              <p className="font-extrabold ">{ele. comment}</p>
                              <h1 className=" font-mono text-md">{ele.date}</h1>
                          </div>
                          
                      </div>
                  )

                  )
                }
              </div>
            
              </article>
            )
            }

            {
            error && <p className="p-2 text-md">Failed to fetch products...</p>
            }
           
            



       </main>
     
     
     
    </>
  )
}
export default ProductCard;