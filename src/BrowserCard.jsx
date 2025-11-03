import chrome from './Images/logo-chrome.svg'
import firefox from './Images/logo-firefox.svg'
import opera from './Images/logo-opera.svg'
import dottedLine from './Images/bg-dots.svg'
import { useEffect } from 'react'
import { useState } from 'react'

const BrowserCard = () => {
  const [isLargeScreen, setIsLargeScreen] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsLargeScreen(window.innerWidth >= 1024); // Tailwind lg = 1024px
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const broswerList = [
    {
      image: chrome,
      header: 'Add to Chrome',
      paragraph: 'Minumum Version 55'
    },
    {
      image: firefox,
      header: 'Add to Firefox',
      paragraph: 'Minumum Version 46'
    },
    {
      image: opera,
      header: 'Add to Opera',
      paragraph: 'Minumum Version 62'
    }
  ]



  return ( <div className="flex flex-col mx-auto justify-center gap-7 mt-6 lg:mt-10 lg:flex-row lg:w-[90%] xl:w-[80%]">
    {broswerList.map((browser, index) => (
      <div key={index} 
      style={
            isLargeScreen ? { transform: `translateY(${index * 2}rem)` } : {}
          }
      className={`flex flex-col mx-auto gap-5 justify-center items-center shadow-soft pt-10 pb-6 px-7 rounded-lg bg-[#FBF9FE] relative md:w-[70%] md:pt-14 md:pb-8 md:gap-9 max-w-72 hover:shadow-glow transition-all duration-300 ease-in-out }
      `}
      >
        <img src={broswerList[index].image} alt="" className=' w-auto' />
        <div className='text-center mb-5'>
          <h3 className='font-semibold'> {broswerList[index].header} </h3>
          <p> {broswerList[index].paragraph} </p>
        </div>
        <img src={ dottedLine } alt="" className='absolute min-w-full bottom-[28%] '  />
        <button className='py-3 mt-1 bg-[#5167DF] text-white px-5 rounded-md text-sm shadow-lg border-2 border-transparent hover:border-[#5167DF] hover:shadow-none hover:bg-transparent hover:text-[#5167DF] animate'>Add & Install Extension </button>
      </div>
    ))}
  </div> );
}
 
export default BrowserCard;