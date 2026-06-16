import {Select} from './Select.jsx'
import {Size,Quantity} from '../config/Config.jsx'
import { RiDeleteBin6Line } from "react-icons/ri";

export function CartItemsDisplay({shoe:{product,size,qty},deleteShoeInCart}){
  return(
    <div className="hover:bg-[#DAFFA2] dark:bg-night dark:hover:bg-night-50 bg-gray-100 cursor-pointer flex flex-col  dark:border-2 dark:border-white">
      <div className="flex-center h-auto p-2 space-x-2 ">
        {/* Image*/} 
        <img className="h-25 bg-white dark:bg-transparent " src={product.src} alt="shoe image" />
        {/*Title and Description*/} 
        <div className="flex flex-col space-y-1">
          <h3 className="font-bold text-xl dark:text-white">{product.title}</h3>
          <p className="text-sm text-gray-500 dark:text-white">{product.description}</p>
        </div>
        {/*Price*/}
        <span className="text-xl font-bold dark:text-white">${product.price}</span>
      </div>

      <div className="flex justify-between p-5 zoom-70 bg-transparent">
       <div className="flex flex-row space-x-5">
          <div className='flex flex-col space-y-2'>
            <span className="font-bold dark:text-white">SIZE</span>
            <Select defaultValue={size} options={Size}/>
          </div>

          <div className='flex flex-col space-y-2'>
            <span className="font-bold dark:text-white">QTY</span>
            <Select defaultValue={qty} options={Quantity}/>
          </div>
       </div>

        <button onClick={() => deleteShoeInCart(product)}><RiDeleteBin6Line size={25} className="cursor-pointer mt-10 dark:text-white"/></button>
      </div>
    </div>
  )
}