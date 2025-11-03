import EmailComponent from "./EmailComp";


const EmailSection = () => {
  return ( <div>
    <div className="text-center text-white mb-5 lg:mb-6">
      <p className="tracking-widest text-xs mb-3 font-light">35,000 ALREADY JOINED</p>
      <h3 className="text-xl text-pretty lg:text-3xl">Stay up-to-date with what we're doing</h3>
    </div>
    <EmailComponent />
  </div> );
}
 
export default EmailSection;