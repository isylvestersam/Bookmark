import logo from './Images/logo-bookmark-light.png'
import facebook from './Images/icon-facebook.svg'
import twitter from './Images/icon-twitter.svg'

const Footer = () => {
  return ( <div className='flex flex-col items-center gap-7 lg:flex-row justify-between'>
    <img src={logo} alt="" className='mx-auto h-5 w-fit lg:mx-0' />
      <div className='flex flex-col text-center text-white gap-4 font-light lg:flex-row navLinks animate text-sm'>
        <a href="#">FEATURES</a>
        <a href="#">PRICING</a>
        <a href="#">CONTACT</a>
      </div>
      <div className='flex gap-5 justify-center'>
        <a href=""><img src={facebook} alt="" /></a>
        <a href=""><img src={twitter} alt="" /></a>
      </div>
  </div> );
}
 
export default Footer;