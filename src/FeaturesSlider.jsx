import ButtonDividerLine from "./ButtonDividerLine";
import DividerLine from "./DividerLine";

const FeaturesSlider = ( { handleFeatureSelect, currFeature } ) => {

  const buttons = [
    "Simple Bookmarking",
    "Speedy Searching",
    "Easy Sharing",
  ]
  return ( <div className="pb-20 mt-10">
    <div className="flex flex-col lg:flex-row lg:w-[70%] mx-auto">
      <ButtonDividerLine />
      {
        buttons.map((label, index) => (
          <div key={index} className="w-full" >
            <button className={`w-full py-3 animate transition-all duration-200 ${currFeature===index
                ? 'text-[#FB5859 font-medium]'
                : 'text-[#84858A] hover:text-[#FB5859]'
            }`} onClick={() => handleFeatureSelect(index) } >
              {label}
            </button>
            <div className={ `border-t-4 w-[30%] mx-auto animate opacity-100 lg:opacity-0 ${
              currFeature === index
                ? 'border-t-[#FB5859] opacity-100'
                : 'border-transparent opacity-0'
            }` }></div>
            <ButtonDividerLine />
          </div>
        ))}
    </div>

    {
      <div className="mx-auto mt-1 lg:w-[70%] opacity-0 lg:opacity-100">
        <div className="flex gap-1">
          {
            buttons.map((_, index) => (
              <div key={index} 
                className={`border-t-4 w-full mx-auto animate ${
                  currFeature === index
                  ? 'border-t-[#FB5859] opacity-100'
                  : 'border-transparent opacity-0'
                }`}>
              </div>
            ))
          }
        </div>
        <div className="hidden w-full border-b border-b-gray-300 h-px mx-auto lg:flex"></div>
      </div>
    }
  </div> );
}
 
export default FeaturesSlider;