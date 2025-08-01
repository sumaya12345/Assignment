import Footer from "./footer"
import H_two from "./Header2"
import Pictures from "./pictures"
import Pragraphs from "./pragraphs"
import RelatedProducts from "./RelatedProducts"
import Text from "./text"
import img1 from "./Image/6i7yAFA2YoXm9RpiU4B5AF-removebg-preview.png"
import img2 from "./Image/buuroyin.png"
import img3 from "./Image/1740900472-removebg-preview.png"
import img4 from "./Image/s-l1200-removebg-preview.png"



function App (){
  return <>
  <div className="bg-gray-800 w-full h-14 sm:flex justify-between text-[13px] font-semibold py-4 px-10 text-white hidden ">
    <div>
      <h1>Welcome to Needus &  Get the best product</h1>
    </div>

    <div className="flex  gap-6">
     <ul>
      <li><h1>ENG <i class="fa-solid fa-arrow-down"></i></h1></li>
     </ul>
      <h1 className="font-sans">|</h1>
       <ul>
      <li><h1>USD <i class="fa-solid fa-arrow-down"></i></h1></li>
     </ul>
    </div>


  </div>
  <H_two/>
<Pictures/>
<Pragraphs/>

<div className="sm:flex sm:mx-12 gap-7 grid grid-cols-2 ml-2">
<RelatedProducts image = {img2} New="New" btn="Add to card" />
<RelatedProducts image = {img2} New="-10%" btn="Add to card" />
<RelatedProducts image = {img2} New="hot"  btn="Add to card"/>
<RelatedProducts image = {img2}  New="2 years warrantly" btn="Add to card"/>
</div>


<div className="flex gap-32 mx-32">
  <Text/>
  <Text/>
  <Text/>
  <Text/>
</div>

<Footer/>
  </>
}

export default App