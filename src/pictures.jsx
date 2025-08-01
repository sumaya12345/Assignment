import picc from "./Image/csm_TV_2022_42_C2_OLED_evo_b75aff8e65-removebg-preview.png";
import irwaa from "./Image/3-imagem-galeria-oled42c2psa-1600-1062v2-removebg-preview.png"
import aawir from "./Image/images__16_-removebg-preview (1).png" 
import wiray from "./Image/lg-oled42c31la-tv-1067-cm-42quot-4k-ultra-hd-smart-tv-wi-fi-black-removebg-preview.png"
import { useState } from "react";

function Pictures(){

    const [Plus, setPlus] = useState(1)

    const tiro = 600.72;
    const incr = () =>{
 setPlus(Plus+1)
    }

       const decr = () =>{
        if(Plus>1){
            setPlus(Plus-1)
        }
 
    }
    return <div className="sm:flex justify-around mt-20 ml-6">
       
       <div className="flex sm:grid grid-cols-1">
        
        <div className="bg-transparent border-2 border-orange-600 w-[100px] h-24">
            <img className="w-[90px] h-20 pt-5 pl-5" src={picc} alt="" /></div>
             <img className="w-[90px] h-20 pt-5 mt-6 pl-5" src={irwaa} alt="" />
             <img className="w-[90px] h-20 pt-5 mt-6 pl-5 " src={aawir} alt="" />
             <img className="w-[90px] h-20 pt-5 mt-6 pl-5 " src={wiray} alt="" />
            
       </div>
       
        <div className="bg-slate-100 mt-10 sm:w-96 sm:h-96 w-72 h-44 ">
             <img className="sm:w-[390px] sm:h-96 sm:pt-5  sm:ml-0 ml-10  w-[190px] h-60 " src={picc} alt="" />
        </div>

         <div className="text-[13px] sm:mt-0 mt-10">
            <p className="pb-1">brand : <span className="text-gray-600">LG</span></p>
            <p className="pb-1">Model  : <span className="text-gray-600">OLDED42C2SP</span></p>
            <p className="pb-1">Availability : <span className="text-gray-600">Only 2 in stock</span> </p>

            <h1 className="pb-1">LG C2 42 (106CM) 4K SMART OLED EVO  ebos | cinema hdr</h1>
             <div className="text-yellow-400">
                <i class="fa-solid fa-star "></i>
                <i class="fa-solid fa-star ml-2"></i>
                <i class="fa-solid fa-star ml-2"></i>
                <i class="fa-solid fa-star ml-2"></i>
                
             </div>

            <ul className="pt-2">
            <li className="flex gap-1 items-center"><div className="w-2 h-2 rounded-full bg-black"></div>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nisi, facere.</li>
            <li className="flex gap-1 items-center"><div className="w-2 h-2 rounded-full bg-black"></div>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nisi, facere.</li>
          <li className="flex gap-1 items-center"><div className="w-2 h-2 rounded-full bg-black"></div>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nisi, facere.</li>
            <li className="flex gap-1 items-center"><div className="w-2 h-2 rounded-full bg-black"></div>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nisi, facere.</li>
            </ul>
            
            <div className="grid grid-cols-3 space-y-6  items-center mt-10">

                <div>
            <button className="bg-transparent border-2 border-orange-600 py-2 px-3 rounded[2px] mt-3">106 cm() 40</button>

                </div>

            <p>121 cm()48</p>
            <p>106 cm()42</p>
            <p>106 cm()42</p>
            <p>106 cm()42</p>
            <p>106 cm()42</p>

            </div>

            <div>
                <h1 className="pt-4 text-gray-600 text-[12px]">USD (Incl.of all texes.):</h1>
                <h2 className="pt-2 text-2xl">${tiro*Plus}</h2>
                <div className="flex gap-2 items-center sm:mt-3 ">
                    
                        <button onClick={decr} className="text-[32px]">-</button>
                        <button className="text-[32px]" >{Plus}</button>
                        <button onClick={incr} className="text-[32px]">+</button>
                <div className="sm:pt-0 pt-10"><button className="bg-orange-600 py-2 px-7 ml-6  border-0 text-[12px] text-white" >buy now </button>
                <button className="bg-transparent  py-2 px-7  border-2 sm: sm:ml-14 ml-40 border-orange-600 text-[12px] text-black" >add to chart</button></div>
                    
                
                </div>
            </div>

        </div>
    </div>
}

export default Pictures