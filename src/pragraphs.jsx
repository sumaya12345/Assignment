import { useState } from "react"

function Pragraphs(){

    const [Muuji,setMuuji] = useState(true)
    const [Muuji2,setMuuji2] = useState(false)
    const [Muuji3,setMuuji3] = useState(false)

    const Des = ()=>{
        setMuuji(true)
        setMuuji2(false)
        setMuuji3(false)

    }
     const Spec = ()=>{
        setMuuji2(true)
        setMuuji(false)
        setMuuji3(false)
    }
     const Rev = ()=>{
        setMuuji3(true)
        setMuuji(false)
        setMuuji2(false)
    }

    return <div>
        <div className="flex sm:gap-24 gap-5 justify-center sm:text-[18px] text-[15px] font-semibold mt-20">
           <div> <h1 onClick={Des}>Description</h1></div>
            <h1 onClick={Spec} >Specification</h1>
            <h1 onClick={Rev} >Reviews</h1>
        </div>

        <div className="font-semibold mt-7 sm:ml-60 ml-6 ">
            <div  style={{display: Muuji === true ? "block" : "none"}} className="mb-10">
            <p className="pb-6">Abdirizak  ipsum dolor sit amet consectetur adipisicing elit. Sint perferendis quas perspiciatis eum. <br />Fugiat labore nihil repellat aliquam ad velit reprehenderit, natus sit, ipsam mollitia molestias <br /> rerum Aperiam aperiam.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint perferendis quas perspiciatis eum. <br />Fugiat labore nihil repellat aliquam ad velit reprehenderit natus sit ipsam mollitia molestias <br /> rerum Aperiam aperiam Fugiat labore nihil repellat aliquam ad velit reprehenderit <br /> natus sit Fugiat labore nihil repellat aliquam ad velit reprehenderit natus siti  <br /> size <span className="text-orange-600">More</span>.</p>

        </div>

        <div  style={{display: Muuji2 === true ? "block" : ""}} className="mb-10 hidden">
            <p className="pb-6">Sumayo Abdi ipsum dolor sit amet consectetur adipisicing elit. Sint perferendis quas perspiciatis eum. <br />Fugiat labore nihil repellat aliquam ad velit reprehenderit, natus sit, ipsam mollitia molestias <br /> rerum Aperiam aperiam.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint perferendis quas perspiciatis eum. <br />Fugiat labore nihil repellat aliquam ad velit reprehenderit natus sit ipsam mollitia molestias <br /> rerum Aperiam aperiam Fugiat labore nihil repellat aliquam ad velit reprehenderit <br /> natus sit Fugiat labore nihil repellat aliquam ad velit reprehenderit natus siti  <br /> size <span className="text-orange-600">More</span>.</p>

        </div>
         <div style={{display: Muuji3 === true ? "block" : ""}}  className="mb-10 hidden ">
            <p className="pb-6"> Canab carab dolor sit amet consectetur adipisicing elit. Sint perferendis quas perspiciatis eum. <br />Fugiat labore nihil repellat aliquam ad velit reprehenderit, natus sit, ipsam mollitia molestias <br /> rerum Aperiam aperiam.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint perferendis quas perspiciatis eum. <br />Fugiat labore nihil repellat aliquam ad velit reprehenderit natus sit ipsam mollitia molestias <br /> rerum Aperiam aperiam Fugiat labore nihil repellat aliquam ad velit reprehenderit <br /> natus sit Fugiat labore nihil repellat aliquam ad velit reprehenderit natus siti  <br /> size <span className="text-orange-600">More</span>.</p>

        </div>
        </div>

        <div className="text-2xl text-center font-semibold mt-20">
        <h1>Related Products</h1>
    </div>
    </div>
}

export default Pragraphs