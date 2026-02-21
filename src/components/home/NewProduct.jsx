import React, { useEffect, useState } from "react";
import { listProductBy } from "../../api/product";
import ProductCard from "../card/ProductCard";
import SwiperShowProduct from "../../utils/SwiperShowProduct";
import { SwiperSlide } from "swiper/react";
import { Link, } from "react-router-dom";


const NewProduct = () => {

  const [data, setData] = useState([]);

  const loadData = () => {
    listProductBy("updatedAt", "desc", 5)
      .then((res) => {  setData(res.data);  })
      .catch((err) => { console.log(err);   }); 
  };

   useEffect(() => {  loadData();   }, []);
  //  console.log(data);

  return (
   <> 
      <div >       
          <SwiperShowProduct >
            { data?.map((item, index) => (
             <SwiperSlide key={index} >
               <Link to={"/shop"}> 
                  <ProductCard item={item}   />
               </Link>           
             </SwiperSlide>   ))
            }
         </SwiperShowProduct> 
      </div>
      
   </>
  );    
};

export default NewProduct;
