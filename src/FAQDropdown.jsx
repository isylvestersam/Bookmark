import arrow from './Images/icon-arrow.svg'
import { useState } from 'react';

const FAQDropDown = () => {
  const [openIndex, setOpenIndex] = useState(null)
  const toggleDropDown = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

const dropDownInfo = [
  {
    question: 'What is Bookmark?',
    answer: 'Bookmark is a simple tool that helps you save and organize your favorite websites in one place. Whether you’re researching, shopping, or just browsing, Bookmark makes it easy to return to the pages you love without losing track of them.'
  },
  {
    question: 'How can I request a new browser extension?',
    answer: 'We currently support Chrome, Firefox, and Edge. If you’d like us to build an extension for another browser, just send a request through our feedback form or email us. We review all suggestions and prioritize based on demand.'
  },
  {
    question: 'Is there a mobile app?',
    answer: `Not yet, but it’s in the works! We’re building a lightweight mobile version that lets you access, edit, and add bookmarks from anywhere. Sign up for our newsletter to be the first to know when it launches.`
  },
  {
    question: 'What about other Chromium browsers?',
    answer: 'Since Bookmark runs on Chromium-based technology, it should already work smoothly on browsers like Brave and Opera. However, we’re constantly testing to ensure full compatibility and a seamless experience across all platforms.'
  }
];
  return ( <div className='flex flex-col mx-auto mt-10 lg:w-[60%]'>
    <div className="flex w-full border-b border-b-gray-300 h-px  " ></div>
    {dropDownInfo.map((item, index) => (
      <div key={index} >
        <button 
        className='flex justify-between w-full py-4 group'
        onClick={() => toggleDropDown(index)}
        >
          <h3 className='group-hover:text-red-500 animate text-left' > { item.question } </h3>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} className={
            `size-6 transition-all duration-500 ${
              openIndex === index 
              ? 'rotate-180 stroke-red-500'
              : ' stroke-[#5167DF]'
            }`
          } >
            <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
          </svg>
        </button>

        <div className={`flex overflow-hidden transition-all duration-500 ease-in-out ${
          openIndex === index 
          ? 'max-h-40 opacity-100 mt-3'
          :'max-h-0 opacity-0'
        }`}>
          <p className='paragraph mt-2 mb-5 mr-auto'> { item.answer } </p>
        </div>
        <div className="flex w-full border-b border-b-gray-300 h-px" ></div>
      </div>
      
    ) )}
    <button className='w-fit mx-auto py-3 mt-7 bg-[#5167DF] text-white px-7 rounded-md text-sm shadow-lg border-2 border-transparent hover:border-[#5167DF] hover:shadow-none hover:bg-transparent hover:text-[#5167DF] animate'>More Info </button>
  </div> );
}

export default FAQDropDown;