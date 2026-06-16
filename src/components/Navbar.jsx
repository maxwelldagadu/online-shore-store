import NikeLogo from '../assets/svg/nike-logo.svg?react'
import {RxHamburgerMenu} from 'react-icons/rx'
import {Routes} from '../config/Config.jsx'
import { TbShoppingBagPlus } from "react-icons/tb";
import { useState } from 'react';


export function Navbar({onClickCartBtn}){
  const [showMenU,setshowMenu] = useState(false);

  return(
    <nav className="flex relative z-5 flex-wrap items-center justify-between py-2 px-4 w-full md:px-20 lx:px-25">
      {/* This is a brand logo */}
      <a href="#">
        <NikeLogo className="h-20 w-20 dark:fill-white" />
      </a>
      <button onClick={() => setshowMenu(pre => pre = !showMenU)} className="lg:hidden cursor-pointer dark:text-white">
        <RxHamburgerMenu className="outline-0" size={30}/>
      </button>
      {/*Menu list*/}
      <div className={`${showMenU ? "hidden" : ""}hidden w-full lg:w-auto bg-gray-50 lg:bg-transparent lg:block`}>
        <ul className="lg:space-x-8 flex flex-col lg:flex-row text-xl uppercase border-2 border-gray-100         
          lg:border-none rounded-lg p-4">
          {Routes.map((route,index) => {
            return <li tabIndex="0" className={`p-2 hover:bg-gray-200 cursor-pointer rounded lg:hover:text-blue-500 dark:lg:text-white lg:hover:bg-transparent focus:bg-blue-500 focus:text-white lg:focus:bg-transparent
            ${(index===3 || index===4) && "lg:text-white"}`}
            key={route}>{route}</li>}
          )}
        </ul>  
      </div>
      {/*Cart */}
      <div onClick={onClickCartBtn} className="fixed left-4 bottom-6 lg:static">
        <div className="flex-center shadow-md rounded-full p-1 cursor-pointer h-10 w-10 bg-gray-100">
          <TbShoppingBagPlus class="h-7 w-7"/>
        </div>
      </div>
    </nav>
  )
} 