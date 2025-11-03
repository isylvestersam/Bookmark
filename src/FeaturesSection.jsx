import HeaderBlock from "./HeaderBlock";
import FeaturesSlider from "./FeaturesSlider";

const FeaturesSection = ({handleFeatureSelect, currFeature}) => {
  return ( <div className="mt-23">
    <HeaderBlock 
      header={'Features'}
      paragraph ={'Our aim is to make it quick and easy for you to access your favourite websites. Your bookmarks sync between your devices so you can access them on the go'}
      />
    <FeaturesSlider handleFeatureSelect={handleFeatureSelect} currFeature={currFeature} />
  </div> );
}
 
export default FeaturesSection;