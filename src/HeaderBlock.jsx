const HeaderBlock = ( { header, paragraph } ) => {
  return ( <div className="text-center">
    <h3 className="text-3xl headers mb-3"> { header } </h3>
    <p className="paragraph lg:w-[50%] md:w-[75%] mx-auto "> { paragraph } </p>
  </div> );
}

export default HeaderBlock;