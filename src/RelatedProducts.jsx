function RelatedProducts(props) {
    return <div>
        

         <div className="bg-gray-200 sm:w-70 sm:h-[400px] w-50 h-[300px]  my-10">
         <div className="flex justify-between ml-2 mr-4 pt-10 text-[12px]">
            <button className="bg-green-500 px-5 py-2 rounded-2xl">{props.New}</button>
            <i className="fa-solid fa-heart mt-2 text-red-500"></i>
         </div>
          <img className="sm:ml-2 w-30 h-30"  src={props.image} alt="" />
                   <button className="bg-white border-2 sm:ml-8 ml-4 border-gray-200 py-2 sm:px-8 px-6 text-[13px]  rounded-lg"><i class="fa-solid fa-cart-shopping mr-4"></i>{props.btn}</button>         

         </div>
            
        
    </div>
}

export default RelatedProducts
