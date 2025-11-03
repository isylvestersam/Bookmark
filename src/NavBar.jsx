import bookmarkLogo  from "./Images/logo-bookmark.svg";
import bookmarkLogoLight  from "./Images/logo-bookmark-light.png";
import ClosedHamburgerIcon  from "./Images/icon-hamburger.svg";
import OpenedHamburgerIcon  from "./Images/icon-close.svg";
import facebookLogo  from "./Images/icon-facebook.svg";
import twitterLogo  from "./Images/icon-twitter.svg";
import { useState, useEffect } from "react";
import DividerLine from "./DividerLine";

const NavBar = ( { currNavState, toggleHamburger } ) => {
  
  useEffect(() => {
    const html = document.documentElement;
    if (!currNavState) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  }, [currNavState]);


  return ( 
    <nav className='relative' >
      <div className="flex pt-7 justify-between items-center">
        <img src={
          currNavState ? bookmarkLogo : bookmarkLogoLight
        } alt="Logo Image" className="z-50"/>
        <button className="hover:cursor-pointer lg:hidden z-50" onClick={() => toggleHamburger()} >
          <img src={ currNavState ? ClosedHamburgerIcon : OpenedHamburgerIcon } alt="Hamburger Icon" className="" />
        </button>

        <div className="navLinks gap-10 hidden lg:flex lg:items-center text-sm ">
          <a href="#">FEATURES</a>
          <a href="#">PRICING</a>
          <a href="#">CONTACT</a>
          <a href="#" className="py-2 bg-[#FB5859] border-2 border-[#FB5859] text-white px-6 rounded-md hover:bg-transparent hover:text-[#FB5859] font-semibold transition-all duration-200 ease-in-out" >LOGIN</a>
        </div>
      </div>

      { !currNavState ? (
        <div className="bg-[#2F354F] opacity-95 fixed top-0 left-0 w- flex flex-col justify-between h-screen w-full z-40 px-8 py-12 transition-all duration-300">
          <div className="navLinks flex flex-col mt-12 gap-5 grow ">
            <DividerLine />
            <a className="text-white text-center w-full hover:cursor-pointer ">FEATURES</a>
            <DividerLine />
            <a className="text-white text-center w-full hover:cursor-pointer">PRICING</a>
            <DividerLine />
            <a className="text-white text-center w-full hover:cursor-pointer">CONTACT</a>
            <DividerLine />
            <button className="text-white text-center w-full hover:cursor-pointer border-2 py-3 rounded-md hover:bg-gray-400 transition-all duration-300 ease-in-out mt-1 md:py-4">LOGIN</button>
          </div>
          <div className="flex items-center gap-10 mx-auto mt-auto mb-24 md:mb-28 ">
            <a href=""><img src={facebookLogo} alt="" /></a>
            <a href=""><img src={twitterLogo} alt="" /></a>
          </div>
        </div>
      ) : ( null ) }


    </nav>
    
  );
}

export default NavBar;