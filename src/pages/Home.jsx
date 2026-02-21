// rafce
// import React from "react";
import ContentCarousel from "../components/home/ContentCarousel";
import BestSeller from "../components/home/BestSeller";
import NewProduct from "../components/home/NewProduct";

// import { Outlet } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <h1 className="text-2xl text-center my-4" > Home 
      </h1> 
        <ContentCarousel />
      <p className="text-2xl text-center my-4">สินค้าขายอย่างดี</p>
      <BestSeller />
      <p className="text-2xl text-center my-4">สินค้าใหม่</p>
      <NewProduct />
       
    </div>
  );
};

export default Home;
