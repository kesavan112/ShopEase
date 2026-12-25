import { useEffect, useState } from "react";

function useFetch(url){
      let[data,setdatas]=useState([]);
      let[error,seterror]=useState(false);
      let[load,setLoad]=useState(true);
      async function GetInfor(){
        try{
        let inf=await fetch(url);
        let val= await inf.json();
        setdatas(val);
        seterror(false);
        setLoad(false);
        }  
        catch(error){
            console.log(error);
            seterror(true); 
        }
        finally{
           setLoad(false);
        }
      }
    useEffect(()=>{
        GetInfor()  
    },[url]) 

    return [data,error,load];
}
export default useFetch;