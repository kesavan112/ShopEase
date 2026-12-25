function Footer(){
  return(
    <>
    <div className="flex  mx-10 mt-3">

        <div className="h-60 w-60 mx-10 border rounded-xl bg-blue-300">
           
                <h1 className="mt-2 text-xl font-bold"> ShopEase</h1>
            
            <div>
                <h1 className="mt-2  text-center"> paragr 10 line</h1>
            </div>
            <div className="flex justify-evenly mt-3">
                <div>I</div>
                <div>T</div>
                <div>X</div>
                <div>Y</div>
            </div>

        </div>
        <div className=" h-60 w-60 mt-4 mx-10 ">
            <h1 className="mt-2 text-xl">Get In touch</h1>
            <h1>Support@gmailcom</h1>
            <h1>1234567890-</h1>
            <h1>Bangalore</h1>
        </div>

        <div className=" h-60 w-60 mx-10">
            <h1 className="m-3 mt-2">Quick Lines</h1>
            <div className="flex justify-around m-1">
                <div>Home</div>
                <div> Carrer</div>
            </div>
            <div className="flex justify-around m-1">
                <div>Home</div>
                <div> Carrer</div>
            </div>
            <div className="flex justify-around m-1">
                <div>Home</div>
                <div> Carrer</div>
            </div>
            <div className="flex justify-around m-1">
                <div>Home</div>
                <div> Carrer</div>
            </div>
        </div>


        <div className="border border-amber-100  w-200 h-60">

            <form>
                 <input type="email"  placeholder=" Enter email" className=" h-10  m-4 border w-100 rounded-3xl bg"/>
                 <br/>
                <input type="email"  placeholder=" Enter Feedback" className=" h-15 w-80 m-4 border  rounded-xl bg"/>
                 <br/>
                 
                 <button className="w-30 bg-blue-200 text-black m-5 rounded-2xl"> Submit</button>
            </form>
        </div>
    </div>

    <div className="w-screen bg-amber-500">
        <h1 className="text-center">copyright@2026 All Rights Perserved pagedone</h1>
    </div>
    </>
  )
}
export default Footer;