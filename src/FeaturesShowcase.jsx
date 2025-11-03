import LeftBluePillBg from "./LeftBluePill";



const FeaturesShowcase = ( { header, paragraph, activeImg, currFeature } ) => {
  

  return ( <div className="relative container mx-auto px-8">
    <LeftBluePillBg currFeature={currFeature} />
    <div className="text-center flex flex-col sm:gap-6 lg:px-16 lg:flex-row lg:gap-32 lg:text-left">
      <img src={ activeImg } className={`mx-auto lg:w-[50%] ${
        currFeature === 0 
          ? 'mt-9 '
          : '-mt-5'
      }`} />
      <div className="mt-12 flex flex-col items-center lg:items-start lg:justify-center mx-auto lg:w-[50%] lg:text-left">
        <h3 className="headers mb-3 lg:mb-5"> { header } </h3>
        <p className="paragraph mb-3 lg:w-[70%] "> { paragraph } </p>
        <button className="w-fit py-2 bg-[#5167E0] px-6 rounded-md text-white border-2 border-transparent hover:border-[#5167DF] hover:bg-transparent hover:text-[#5167DF] animate">More Info</button>
      </div>
  </div>
  </div> );
}
 
export default FeaturesShowcase;