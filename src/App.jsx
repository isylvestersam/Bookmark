import { useState } from 'react'
import './index.css'
import NavBar from './NavBar'
import HeroSection from './HeroSection'
import FeaturesSection from './FeaturesSection'
import FeaturesShowcase from './FeaturesShowcase'
import featuresTabOneImg from "./Images/illustration-features-tab-1.svg"
import featuresTabTwoImg from "./Images/illustration-features-tab-2.svg"
import featuresTabThreeImg from "./Images/illustration-features-tab-3.svg"
import HeaderBlock from "./HeaderBlock";
import BrowserCard from './BrowserCard'
import FAQDropDown from './FAQDropdown'
import EmailSection from './EmailSection'
import Footer from './Footer'

function App() {
  const [currNavState, setNavState] = useState(true)
  const [currFeature, setCurrFeature] = useState(0)
  const featuresArray = [
    { 
        header: 'Bookmark in one click',
        paragraph: 'Organize your bookmarks however you like. Our simple drag-and-drop interface gives you complete control over how you manager your favourite sites',
        activeImg: featuresTabOneImg
    }, 
    { 
      header: 'Share your bookmarks',
      paragraph: 'Easily share your bookmarks and collections with others. Create a shareable link that you can send at the click of a button',
      activeImg: featuresTabTwoImg
    },
    { 
      header: 'Intelligent search',
      paragraph: 'Our powerful search feature will help you find saved sites in no time at all. No need to trawl all of your bookmarks',
      activeImg: featuresTabThreeImg
    }
    ]

  function handleFeatureSelect(featureNum) {
    setCurrFeature(featureNum)
  }
  
    function handleHamburger() {
      setNavState((opened) => !opened)
    }

  return (
    <div className='relative font-Rubik min-h-screen'>
      <div className={!currNavState ? 'absolute top-0  min-h-screen w-full opacity-100 -z-50 transition-all duration-300 ease-in-out' : 'opacity-0 transition-all duration-300 ease-out' } >
      </div>
      <div className='container mx-auto px-8 lg:px-16'>
        <NavBar currNavState={currNavState} toggleHamburger={handleHamburger} />
      </div>
      <HeroSection />
      <div className='container mx-auto px-8 lg:px-16'>
        <FeaturesSection handleFeatureSelect={handleFeatureSelect} currFeature={currFeature} />
      </div>
      <section>
        < FeaturesShowcase 
            header={featuresArray[currFeature].header}
            paragraph={featuresArray[currFeature].paragraph}
            activeImg={featuresArray[currFeature].activeImg}
            currFeature={currFeature}
            />
      </section>
      <section className='mt-32 container mx-auto px-8 lg:px-16'>
        <HeaderBlock 
          header={'Download the extension'}
          paragraph ={`We've got more browsers in the pipeline. Please do let us know if you've got a favourite you'd like us to priortize`}
        />
        <BrowserCard />
      </section>
      <section className='mt-32  container mx-auto px-8 lg:px-16 xl:mt-48'>
        <HeaderBlock 
          header={'Frequently Asked Questions'}
          paragraph ={`Here are some of our FAQs. If you have any other questions you'd like answered, please feel free to email us`}
        />
        < FAQDropDown />
      </section>
      <section className='bg-[#5266DF] '>
        <div className='pt-12 pb-16 mt-32  container mx-auto px-8 lg:px-16 xl:mt-48'>
          <EmailSection />
        </div>
      </section>
      <section className='bg-[#242946] '>
        <div className='container mx-auto px-8 py-5 pb-5 lg:px-16'>
          <Footer />
        </div>
      </section>
    </div>
    
  )
}

export default App
