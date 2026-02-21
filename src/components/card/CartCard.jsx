import React, { useEffect } from "react";
import { Trash2, Minus, Plus } from "lucide-react";
import useEcomStore from "../../store/ecom-store";
import { Link } from "react-router-dom";
import { numberFormat } from '../../utils/number';
import { listUserCart } from "../../api/user";
import { motion } from "motion/react";


const CartCard = () => {
  // Javascript
  const token = useEcomStore((state)=>state.token);
  const carts = useEcomStore((state) => state.carts);
  const actionUpdateQuantity = useEcomStore((state) => state.actionUpdateQuantity );
  const actionRemoveProduct = useEcomStore((state) => state.actionRemoveProduct );
  const getTotalPrice = useEcomStore((state) => state.getTotalPrice);
  // console.log(carts);
  //  console.log( "user is : ",user);
  
  //  const UserOldCart = async ()=> {
  //    const {data} = await listUserCart(token) ;
  //    console.log('OldCart Cart are', data );
  //   }

  //    useEffect(()=>{
  //     UserOldCart();  
  //   },[])
  
  // console.log('current Cart is',carts );
     

  return (
    <div  > 
      <div className="flex justify-center mb-4"> 
        <h1 className="text-2xl font-bold ">ตะกร้าสินค้า</h1> 
      </div> 
    <motion.div  
               initial={{ opacity: 0, scale: 0.5, }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.1 }}  >

      
      {/* Border */}
      <div className="border-0 rounded-md ">
        {/* Card */}
        {carts.map((item, index) => (
          <div key={index} className="bg-gray-50 p-2 rounded-md shadow-md mb-2">
            {/* Row 1 */}
            <div className="flex justify-between mb-2">
              {/* Left */}
              <div className="flex gap-2 items-center">
                {item.images && item.images.length > 0 ? 
                (
                  <img  className="w-16 h-16 rounded-md"  src={item.images[0].url}  />
                ) : 
                ( <div
                    className="w-16 h-16 bg-gray-200  rounded-md flex text-center items-center" >
                    No Image
                  </div>
                )}

                <div>
                  <p className="font-bold">{item.title}</p>
                  <p className="text-sm">{item.description}</p>
                </div>
              </div>
             
              {/* Right */}
              <div  onClick={() => actionRemoveProduct(item.id)} 
                  className="text-red-600 p-2 hover:scale-105 " >
                <Trash2 />
              </div>
            </div>

            {/* Row 2  */}
            <div className="flex justify-between">
              {/* Left */}
              <div className="border-0 rounded-sm px-1 py-1 flex items-center">
                <button
                  onClick={() => actionUpdateQuantity(item.id, item.count - 1)}
                  className="px-1 py-1 bg-gray-200 rounded-sm hover:bg-gray-500">
                  <Minus size={16} />
                </button>

                <span className="px-4">{item.count}</span>

                <button
                  onClick={() => actionUpdateQuantity(item.id, item.count + 1)}
                  className="px-1 py-1 bg-gray-200 rounded-sm hover:bg-gray-500" >
                  <Plus size={16} />
                </button>
                <div className="mx-1"> = </div> <div className="font-bold text-blue-500 ">{numberFormat(item.price * item.count)}</div>
              </div>
              {/* Right */}
             
            </div>
          </div>
        ))}

        {/* Total */}
        <div className="flex justify-between px-2">
          <span className="font-bold text-xl">รวมทั้งหมด</span>
          <span className="font-bold text-xl">{numberFormat(getTotalPrice())}</span>
        </div>
        {/* Button */}
        <Link to="/cart">
          <button
            className="mt-4 bg-green-500 hover:bg-green-700  text-white w-full py-2 rounded-md shadow-md" >
            ดำเนินการชำระเงิน
          </button>
        </Link>
      </div>

   </motion.div> 
   </div>
  );
};

export default CartCard;
