import React, { useEffect } from 'react'
import ProductCard from '../components/card/ProductCard'
import useEcomStore from '../store/ecom-store'
import SearchCard from '../components/card/SearchCard'
import CartCard from '../components/card/CartCard'


const Shop = () => {
  const getProduct = useEcomStore((state)=>state.getProduct);
  const products = useEcomStore((state)=>state.products);
 
  useEffect(()=>{
    getProduct()
  },[])

  return (
    <div className='flex'>

      {/* SearchBar */}
      <div className='w-2/12 p-2 bg-blue-300 rounded-md h-screen overflow-auto'>
        <SearchCard />
      </div>

      {/* Product Card */}
      <div className='w-8/12 px-1 py-0 bg-gray-100 rounded-md h-screen overflow-y-auto'>
       <div className='flex justify-center  bg-blue-300 rounded-md '>   
        <p className='text-2xl font-bold mb-4'>สินค้าทั้งหมด</p> 
       </div>   
        <div className='flex flex-wrap gap-3 py-1 '>
          {
            products.map((item,index)=>
              <ProductCard key={index} item={item} />
            )
          }     
        </div>
      </div>

      {/* Cart */}
      <div className='w-2/12 p-2 py-0 bg-blue-300 rounded-md h-screen overflow-auto '>
        <CartCard />
      </div>

    </div>
  )
}

export default Shop