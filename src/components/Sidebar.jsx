import { useState } from "react";

export function Sidebar({children,isOpen,closeCart}){

  return(
    <div>
      {isOpen && <div className="fixed top-0 z-5 left-0 h-full w-full bg-black opacity-50"></div>}
      <div className={`bg-white overflow-y-auto z-10 p-4 absolute top-0 right-0 h-full w-full transition duration-700 transform ${isOpen ? "translate-x-0" : "translate-x-full"} md:w-[50%] lg:w-[35%] dark:bg-night`}>
        <button onClick={closeCart} className="absolute right-6 top-6 text-3xl cursor-pointer outline-0 font-normal lg:text-5xl dark:text-white">&times;</button>
        {children}
      </div>   
    </div>
  )
}