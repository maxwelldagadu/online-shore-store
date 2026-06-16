// import {Logos} from '../config/Config.jsx'
import {Logos} from '../config/Config.jsx'
import '../scss/slidebar/SlideBar.scss'
import { useEffect } from 'react';


function LogoSlide(){

  useEffect(()=> {
    // Append the logos to the parent div so the animation stays seamlesss
    const logos = document.querySelector('.logoSlide__block').cloneNode(true);
    const parentDiv = document.querySelector('.logoSlide');
    parentDiv.appendChild(logos);
  },[])


  return(
    <div className="logoSlide before:bg-linear-to-r before:from-[#ffffff] after:bg-linear-to-l after:from-[#ffffff] dark:before:bg-linear-to-r dark:before:from-[#0D1120] darK:after:bg-linear-to-l dark:after:from-[#0D1120]">
      <div className="logoSlide__block">
        <div className="logoSlide__div">
        {Logos.map((logo,index) => <img key={index} className="logoSlide__logo invert dark:invert-0" src={logo} alt="Brand Logo" />)}
        </div>
      </div>
    </div>
  )
}

export default LogoSlide;