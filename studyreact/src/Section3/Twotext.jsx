import React from 'react'

const Twotext = ({number,heading,paragrap}) => {
  return (

    <div className='  h-[12vw] w-[26vw]  p-[2vw]'>
        <h1 className='text-[4vw] mt-[1vw] ml-[1vw] '>{number}</h1>
        <h2 className='text-[2.7vw] ml-[7vw] mt-[-9vw]'>{heading}</h2>
        <p className='text-[16px] ml-[7vw]'>{paragrap}</p>
        

    </div>
    
    
  )
}

export default Twotext