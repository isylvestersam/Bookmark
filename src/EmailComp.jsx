
const EmailComponent = () => {
  return ( <div className="flex flex-col justify-center gap-3 lg:flex-row">
    <input type="email" name="" id="" className="bg-white py-3 px-5 rounded-md placeholder:text-gray-300 placeholder:text-sm focus:outline-none" placeholder="Enter your email address" />
    <button className='py-3 mt-1 bg-red-400 text-white px-5 rounded-md text-sm shadow-lg border-2 border-transparent hover:border-red-400 hover:shadow-none hover:bg-white hover:text-red-400 active:bg-red-500 active:text-white animate lg:mt-0'>Contact Us </button>
  </div> );
}
 
export default EmailComponent;