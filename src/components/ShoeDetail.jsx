import nikeShoe from '../assets/n1-min.png'
import {Select} from './Select.jsx'
import {Size,Quantity} from '../config/Config.jsx'
import { useState } from 'react'

export function ShoeDetail({shoe,onClickAddToCart}){

  // Update the size and quantity
  const [inputData,setInputData] = useState({qty:null,size:null});

  return (
    <div className="flex flex-col space-y-10 lg:flex-row-reverse lg:space-y-0 mb-10">
      <div className="flex-1 p-4 lg:-mt-28 lg:ml-25">
        <div className="flex-center h-full bg-linear-to-br from-[#f637cf] via-[#E3D876] to-[#4DD4C6]">
          <img src={shoe.src} className="animate-shoeAnimate ml-15" alt="Nike Shoe" />
        </div>
      </div>
      <div className="flex-1 px-4 py-6 space-y-6">
        {/* Shoe name */}
        <div className="text-5xl text-center font-black md:text-7xl p-3 dark:text-white">
          <h2>
            {shoe.title} 
          </h2>
        </div>
        {/* Shoe deetail */}
        <div className=" font-medium text-center text-sm md:text-xl text-gray-700 px-4 py-2 dark:text-white">
          <h3>
            {shoe.description}
          </h3>
        </div>

        <div className="flex justify-start space-x-4">
          {/* Shoe pricing */}
          <div className="font-extrabold text-3xl md:text-5xl inline-block p-3 rounded dark:text-white">
            <h3>$ {shoe.price}</h3>
          </div>
          {/* Product quantity seletion */}
          <Select onSelectChange={(qty) => setInputData({...inputData,qty})} defaultValue={"QTY"} options={Quantity} />
          <Select onSelectChange={(size) => setInputData({...inputData,size})} defaultValue={"SIZE"} options={Size} />
        </div>

        <div className="space-x-10 flex items-center justify-center">
          {/* Add to cart buton */}
          <button onClick={() => onClickAddToCart(shoe,inputData.qty,inputData.size)} className="p-2 text-xl font-medium rounded text-white bg-black hover:bg-gray-800 cursor-pointer active:bg-gray-700 dark:text-black dark:bg-white dark:hover:bg-gray-100">Add to cart
          </button>
          {/* Product info link */}
          <a className="underline underline-offset-5 text-sm font-normal cursor-pointer dark:text-white" href="#">
            View details
          </a>
        </div>
      </div>
    </div>
  )
}