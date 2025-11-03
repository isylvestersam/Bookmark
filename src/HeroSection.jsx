import RightBluePillBg from './RightBluePillBg';
import heroImage from './Images/illustration-hero.svg'

const HeroSection = () => {
  return (
    <div className='mt-24 relative overflow-x-hidden z-10'>
      <RightBluePillBg />
      <div className="container mx-auto px-8 lg:px-16">
        <div className='flex flex-col justify-center lg:flex-row-reverse '>
          <img src={heroImage} alt="" className='lg:w-1/2' />
          <div className='text-center mt-9 text-pretty  lg:text-left'>
          <h3 className='text-[#26283F] text-3xl text-pretty font-semibold lg:text-4xl '> A Simple Bookmark Manager</h3>
          <p className='mt-4 text-[#84858A] lg:w-[80%]'> A clean and simple interface to organize your favourite websites. Open a new browser tab and see your sites load instantly. Try it for free.</p>
          <div className='mt-5 flex gap-3 justify-center font-semibold lg:justify-start '>
            <button className='py-3 bg-[#5167DF] text-white px-5 rounded-md text-sm shadow-sm border-2 border-transparent hover:border-[#5167DF] hover:shadow-none hover:bg-transparent hover:text-[#5167DF] transition-all duration-300 ease-in-out '>Get it on Chrome</button>
            <button className='py-3 bg-[#F8F6F6] text-[#585965] px-5 rounded-md text-sm shadow-lg border-2 border-transparent hover:border-gray-500 hover:bg-transparent hover:text-gray-500 transition-all duration-300 ease-in-out hover:shadow-none '>Get it on Firefox</button>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;