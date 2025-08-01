function H_two(){
    return <>
     <div className="sm:flex justify-between mt-10 px-10 items-center hidden ">
        <div>
            <h1 className="text-3xl font-bold">Needus <span className="text-orange-500 text-4xl">.</span></h1>
        </div>
        <div className="flex items-center  ">

          

            <div className="bg-slate-100 border-2 border-gray-200 w-[400px] h-12   ">
                <h1  className="text-[14px] pt-3 pl-6">Serach product</h1></div>
            <div className="flex gap-2 bg-slate-100 w-[200px] h-12 border-2 border-gray-200 ">
                <h1 className="pt-3 pl-2">All categories </h1>
           <i class="fa-solid fa-arrow-down pt-4"></i>
           <div className=" bg-gray-800 w-12 h-11 "> <i class="fa-solid fa-magnifying-glass pt-4 text-white pl-4  "></i></div>
            </div>
        </div>

        <div className="flex gap-4 items-center">
            <button className="bg-transparent border-0  text-gray-800">Login</button>
            <button className="bg-transparent border-0 text-gray-800">Sign Up</button>
            <i class="fa-regular fa-heart"></i>
            <i class="fa-solid fa-cart-shopping relative"><span className="bg-orange-700 py-1 w-6 absolute -top-6 right-0 h-5 text-white rounded-xl text-[10px]">6</span></i>
        </div>
    </div>


    <div className="flex gap-10 px-6 sm:hidden mt-6 ">
            <h1 className="text-3xl font-bold">Needus <span className="text-orange-500 text-4xl">.</span></h1>
            <div className="text-[18px]">
            <i class="fa-solid fa-magnifying-glass pt-4  "></i>
            <i class="fa-regular fa-user ml-2"></i>
            <i class="fa-regular fa-heart ml-2"></i>
            <i class="fa-solid fa-cart-shopping relative ml-2"><span className="bg-orange-700 py-1 w-6 absolute -top-6 right-0 h-5 text-white rounded-xl text-[10px]">6</span></i>
            <i class="fa-solid fa-bars ml-2 pr-4 bg-orange-600 py-3 px-6 text-white"></i>
            </div>


    </div>

    <div className="bg-gray-800 w-full h-16 mt-10 sm:flex justify-around items-center hidden">
        <div className="bg-orange-700 w-[220px] h-16 flex gap-5 text-[13px] pl-10 font-semibold text-white items-center">
            <i class="fa-solid fa-bars"></i>
            <h1>All categories</h1>
            <i class="fa-solid fa-down-long pt-1"></i>
        </div>

        <div>
            <ul className="flex gap-10 text-white text-[10px]">
                <li className="flex gap-3"><h5>HOME</h5>
            <i class="fa-solid fa-arrow-down pt-1"></i>
                 </li>
                 <li className="flex gap-3"><h5>ABOUT</h5>
            <i class="fa-solid fa-arrow-down pt-1"></i>
                 </li>
                <li className="flex gap-3"><h5>PRODUCT</h5>
            <i class="fa-solid fa-arrow-down pt-1"></i>
                 </li>
                <li className="flex gap-3"><h5>PAGES</h5>
           <i class="fa-solid fa-arrow-down pt-1"></i>
                 </li>
                <li className="flex gap-3"><h5>CONTACT</h5>
           <i class="fa-solid fa-arrow-down pt-1"></i>
                 </li>
            </ul>
        </div>

        <div className="bg-white w-1 h-16 "></div>

        <div className="flex gap-7 text-[13px] text-white">
            <div className="mt-2"><i class="fa-solid fa-headset text-[20px] text-orange-600"></i></div>
            <ul>
                <li className="text-gray-300">Contact us with 24/7</li>
                <li>+252-613955250</li>
            </ul>
        </div>
    </div>

    <div className="text-center   font-mono w-full h-52  bg-slate-100">
        <h1 className="text-[30px] font-bold pt-16">TV COLLECTION </h1> 
        <p className="text-gray-700 text-[12px]">HOME/PRODUCT/TV COLLECTION</p>
    </div>
    </>
}

export default H_two