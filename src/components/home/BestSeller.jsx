import React, { useEffect, useState } from "react";
import { listProductBy } from "../../api/product";
import ProductCard from "../card/ProductCard";
import SwiperShowProduct from "../../utils/SwiperShowProduct";
import { SwiperSlide } from "swiper/react";
import { Link,  } from "react-router-dom";


const BestSeller = () => {

  const [data, setData] = useState([]);
  
  const loadData = () => {
    listProductBy("sold", "desc", 15)
      .then((res) => { setData(res.data)  }) 
      .catch((err) => {  console.log(err)  })
  };

  useEffect(() => {  loadData()  } , []);
 
  return (
    <SwiperShowProduct>
      { data?.map((item, index) => (
        <SwiperSlide key={index} >
          <Link to={"/shop"}> 
          <ProductCard item={item}    />
          </Link> 
        </SwiperSlide>  ))
      }
    </SwiperShowProduct>
  );
};

export default BestSeller;
