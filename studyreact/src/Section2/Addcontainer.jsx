import React from 'react'

const Addcontainer = ({img, text}) => {
  return (
    <div className='h-150   flex justify-center items-center '>
      <div className=' h-100 w-90 bg-black'>
      <img src={img} alt='error' className=' ml-28 -mt-23 h-123'/>
      <p className='-mt-65 text-black text-3 ml-5'>{text}</p>
      <button className='border-2 w-26 h-10 mt-49 ml-5 cursor-pointer rounded-3xl bg-white text-black hover:bg-orange-500'>EXPLORE</button>

      
      </div>
      
    </div>
  )
}

export default Addcontainer
