import { useState } from 'react'

import { BrowserRouter, Routes, Route } from "react-router";
import './App.css'
import Login from './Pages/Login'

import Navbar from './Component/Navbar'
import Footer from './Component/Footer'
import Sider from './Component/Sider'
import Home from './Pages/Home'
import Product from './Pages/Products'
import Cart from './Pages/Cart'
import MyOrder from './Pages/MyOrder'
import MyWhishList from './Pages/MyWhishlist'
import Profile from './Pages/Profile';
import NotpageFound from './Component/NotpageFound';
import Register from './Pages/Register';
import ProductCard from './Pages/ProductCard';
import Storecontext from './Scriptsdata/Storecontext';

function App() {
    let[orders,setdetails]=useState([]);
    let[addto,setaddtocart]=useState([]);
    let[addtowhi,setaddtowhi]=useState([]);
    let[register,setregister]=useState();
    console.log(register);
    function addtomini(value){
       
       let m = addto.filter((ele) => ele.id !== value);
      setaddtocart(m);
    }
  return (
    <>
     <BrowserRouter>
     <Storecontext.Provider value={{orders,addtomini,addto,addtowhi,register}}>
      <Routes>
         <Route path="/" element={<Register setregister={setregister}/>}></Route>
          <Route path="/login" element={<Login/>}></Route>
        <Route  path="/dashboard" element={<Home/>} ></Route>
        <Route path="/myorder" element={<MyOrder />}></Route>
        <Route path="/mycart" element={<Cart/>}></Route>
        <Route path="/mywhishlist" element={<MyWhishList/>}></Route>
        <Route path="/products" element={<Product/>}>
              <Route path=":value" element={<Product/>}></Route>
        </Route>
        <Route path="/details/:id" element={<ProductCard fctio={setdetails} fctiol={setaddtocart} fctionl={setaddtowhi}/>}> </Route>
        <Route path="/profile" element={<Profile/>}></Route>
        <Route path="/setting" element={<MyOrder/>}></Route> 
        <Route path="/Logout" element={<Login/>}></Route> 
        
        
       
       <Route path="*" element={<NotpageFound/>}></Route>
      </Routes>
    </Storecontext.Provider>
    </BrowserRouter>
    {/* <Profile/> */}
    
     
    </>
  )
  
}

export default App
