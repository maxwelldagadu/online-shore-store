import {Shoes} from '../config/Config.jsx'
import { CartItemsDisplay } from './CartItemsDisplay'

export function Cart({cartList,deleteFromCart}){
  return(
    <div>
      <h2 className="text-2xl font-bold my-5 dark:text-white">Cart</h2>
      <ul className="space-y-5">
        {cartList.map((shoe,index) => <li key={index}><CartItemsDisplay shoe={shoe} deleteShoeInCart={deleteFromCart}/></li>)}
      </ul>
    </div>    
  )
}