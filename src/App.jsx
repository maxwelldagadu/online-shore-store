import {Navbar} from './components/Navbar.jsx'
import {ShoeDetail} from './components/ShoeDetail.jsx'
import  {Card} from './components/Card.jsx'
import {Shoes} from './config/Config.jsx'
import  {NewArrivalsSection} from './components/NewArrivalsSection.jsx'
import {Sidebar} from './components/Sidebar.jsx'
import { CartItemsDisplay } from './components/CartItemsDisplay.jsx'
import {Cart} from './components/Cart.jsx'
import { useState,useEffect } from 'react'
import { BiSun, BiMoon } from 'react-icons/bi'
import LogoSlide from './components/LogoSlide.jsx'
import Footer from './components/Footer.jsx'

export function App(){

  const [currentShoe,setCurrentShoe] = useState(Shoes[0]);
  const [cartList,setCartList] = useState([]);
  const [openCart,setOpenCart] = useState(false);

  // Adding a shoe item to the cart
  function addToCart(product,qty,size){
    if(qty && size){
      const updatedCart = [...cartList];
      updatedCart.push({product,qty,size});
      setCartList(updatedCart);
    }
  }

  // Remove shoe from list
  function removeFromCart(cartShoe){
    const cartData = [...cartList];
    const shoeIndex = cartData.findIndex(shoe => shoe.product.id === cartShoe.id);
    cartData.splice(shoeIndex,1)
    setCartList(cartData);
  }

  /* Dark mode functionality */
  useEffect(() => {
    const isDarkMode = localStorage.getItem("isDarkMode");
    if(isDarkMode != "true") return;
    window.document.documentElement.classList.add("dark");
  },[])

  /* Store current dark mode state into local storage */
  const toggleDarkMode = () =>{
    window.document.documentElement.classList.toggle("dark");
    
    localStorage.setItem("isDarkMode",window.document.documentElement.classList.contains("dark"))
  }


  return(
    <div className="p-10 animate-shoeFadeIn dark:bg-night">
      <Navbar onClickCartBtn = {() => {setOpenCart(pre => !openCart)}} />

      <ShoeDetail shoe={currentShoe} onClickAddToCart={addToCart}/>

      <LogoSlide />

      <NewArrivalsSection shoes ={Shoes} onClickCurrentShoe={setCurrentShoe} />
      
      <Sidebar isOpen={openCart} closeCart={() => {setOpenCart(pre => !openCart)}}>
        <Cart cartList={cartList} deleteFromCart={removeFromCart}/>
      </Sidebar>

      <div className="fixed bottom-10 right-15 z-10">
        <button onClick={toggleDarkMode} className=" outline-0 shadow-bg cursor-pointer px-4 py-4 bg-night rounded-full text-center text-white dark:bg-white dark:text-night">
          <BiSun size={25} className="hidden dark:block"/>
          <BiMoon size={25} className="dark:hidden"/>
        </button>
      </div>

      <Footer />
    </div>
  )
}
