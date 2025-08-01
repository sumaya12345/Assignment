import mypic from "./Image/buuroyin.png"
function Footer(){
    return <>
    <div className="bg-gray-800 w-full h-32 text-white mt-10 sm:mt-52 mb-10 sm:block hidden">
        <div className="flex justify-around items-center">
           <div className="flex gap-6 mt-6"> 
             <div><i class="fa-solid fa-newspaper text-orange-700 text-[40px] mt-2"></i></div>
            <ul>
                <li className="font-bold text-2xl">Join our newsletter and Get offers</li>
                <li className="text-gray-300">Sign up our newsletter</li>
            </ul>
           </div>

           <div>
              <div className="flex items-center">

          

            <div className=" relative bg-slate-100 border-2 border-gray-200 w-[400px] mt-6 h-12 text-black">
                <h1  className="text-[14px] pt-3 pl-6">Serach product</h1>
            <div className="flex gap-2 bg-orange-600 w-[100px] h-[50px] absolute -top-1 left-[329px] "> 
                <h1 className="text-white  pl-2 pt-2">Subscribe</h1>
            </div>
            </div>
        </div>
           </div>
        </div>

        <div className="bg-black w-full h-[500px]">

            <div className="flex justify-between  mt-10 px-10 py-16">
            <div>
                <h1 className="font-bold text-2xl pb-4">ABOUT US</h1>
                <p>Lorem ipsum, dolor sit amet consectetur <br />. Quae nihil aspernatur enim impedit deleniti <br /> veritatis commodi, esse officiis incidunt modi  <br />minima.</p>
                <div className="mt-4">
                    <i class="fa-brands fa-facebook-f m-2"></i>
                    <i class="fa-brands fa-instagram m-2"></i>
                    <i class="fa-brands fa-whatsapp m-2"></i>
                    <i class="fa-solid fa-s m-2"></i>
                    <i class="fa-brands fa-square-youtube"></i>
                </div>
            </div>

            <div>
                <h1 className="font-bold text-2xl pb-4">INFORMATION</h1>
                <ul>
                    <li >About</li>
                    <li className="pt-2">Delivery information</li>
                    <li className="pt-2">privacy policy</li>
                    <li className="pt-2">Sales</li>
                    <li className="pt-2">Terms & condition</li>
                    <li className="pt-2">EMI Payment</li>
                </ul>
            </div>

            <div>
                <h1 className="font-bold text-2xl pb-4">ACCOUNT</h1>
                <ul>
                    <li>My account</li>
                    <li className="pt-2">My Others </li>
                    <li className="pt-2">Returns </li>
                    <li className="pt-2">Shipping</li>
                    <li className="pt-2">Wishlist</li>
                    <li className="pt-2">EMAccount details</li>
                </ul>
            </div>

            <div>
                <h1 className="font-bold text-2xl pb-4">STORE</h1>
                <ul>
                    <li className="pt-2">Affiliate</li>
                    <li className="pt-2">Discounts </li>
                    <li className="pt-2">Sales </li>
                    <li className="pt-2">Contacts</li>
                    <li className="pt-2">All connections</li>
                    
                </ul>
            </div>
            </div>
         <div className="border-b-2 border-white w-[1000px] h-1 ml-28"></div>
           
           <div className="flex justify-center gap-2 pt-4">
            <img className="w-20 h-20" src={mypic} alt="" />
            <img className="w-20 h-20" src={mypic} alt="" />
            <img className="w-20 h-20" src={mypic} alt="" />
            <img className="w-20 h-20" src={mypic} alt="" />
           </div>
           <p className="ml-[490px]">&copy; Copyright.2024.All Right.reserved</p>
        </div>
 
 
    </div>

    <div className="sm:hidden bg-gray-700 w-full h-[500px] mt-10 text-[10px]  text-white">
    <div>
         <div className="flex gap-6 pt-10 pl-5 text-white"> 
             <div><i class="fa-solid fa-newspaper text-orange-700 text-[28px] mt-2"></i></div>
            <ul className=" text-[18px] ">
                <li className="font-bold">Join our newsletter and Get offers</li>
                <li className="text-gray-300">Sign up our newsletter</li>
            </ul>
           </div>

           <div className=" relative bg-slate-100 border-2 border-gray-200 w-[270px] mt-6 ml-10 h-12 text-black">
                <h1  className="text-[14px] pt-3 pl-6">Serach product</h1>
            <div className="flex gap-2 bg-orange-600 w-[80px] h-[50px] absolute -top-1 left-[209px] "> 
                <h1 className="text-white  pl-2 pt-4">Subscribe</h1>
            </div>
            </div>
    </div>

    <div className="bg-black w-full h-[600px] mt-6">

        <div className="pt-10">
            <div className="bg-gray-600 w-96 h-10 flex justify-between px-6 py-3 text-[16px]  ">
            <h1>ABOUT US</h1>
            <i class="fa-solid fa-arrow-down"></i>

        </div>
        </div>
        <div className="pt-10">
            <div className="bg-gray-600 w-96 h-10 flex justify-between px-6 py-3 text-[16px]  ">
            <h1>INFORMATION</h1>
            <i class="fa-solid fa-arrow-down"></i>

        </div>
        </div>
        <div className="pt-10">
            <div className="bg-gray-600 w-96 h-10 flex justify-between px-6 py-3 text-[16px]  ">
            <h1>ACCOUNT </h1>
            <i class="fa-solid fa-arrow-down"></i>

        </div>
        </div>
        <div className="pt-10">
            <div className="bg-gray-600 w-96 h-10 flex justify-between px-6 py-3 text-[16px]  ">
            <h1>STORE</h1>
            <i class="fa-solid fa-arrow-down"></i>

        </div>
        </div>
        <div className="pt-10">
            <div className="bg-gray-600 w-96 h-10 flex justify-between px-6 py-3 text-[16px]  ">
            <h1>CONTACT</h1>
            <i class="fa-solid fa-arrow-down"></i>

        </div>
        </div>

        <div className="flex justify-center gap-2 pt-10">
            <img className="w-16 h-16" src={mypic} alt="" />
            <img className="w-16 h-16" src={mypic} alt="" />
            <img className="w-16 h-16" src={mypic} alt="" />
            <img className="w-16 h-16" src={mypic} alt="" />
           </div>
           <p className=" ml-32 text-white  ">&copy; Copyright.2024.All Right.reserved</p>
        
    </div>
 </div>

 </>

    
}

export default Footer