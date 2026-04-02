import React from 'react'
import herohoodie from "../assets/herohoodie.png";
const HeroImage = () => {
  return (
    <div className='my-30 mx-80'>
        <div className='border-2 bg-pink-200 h-120 w-230 -mx-19'>
            <img className='-mt-31 h-168 ml-53' src={herohoodie } alt="image" />
        </div>
        <div className='border-2 bg-white h-25 w-65 -mt-37 -mx-4'>
            <h3 className='text-black w-39 ml-8 mt-4'>SWIPE</h3>
            <hr className="border-1 border-black  w-39 ml-8  mt-1" />

            <h3 className='text-gray-400 ml-8 mt-4'>DISCOVER NOW</h3>


        </div>
    </div>
  )
}

export default HeroImage