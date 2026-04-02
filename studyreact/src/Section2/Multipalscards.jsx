import React from 'react'
import { ArrowUpRight } from "lucide-react";

const Multipalscards = ({img}) => {
  return (
    <div className=' h-[412px] w-[361px] flex-shrink-0    ' >
        <div className='border-2 h-100 w-84 overflow-x-hidden  '>
            <div className='border-2 h-10 w-20 ml-7 mt-5 rounded-3xl flex items-center justify-center'>
                <h2>$14.22</h2>
                </div>
                <div className='border-2 h-12 w-12 ml-65 rounded-4xl -mt-11 flex items-center justify-center '>
                <ArrowUpRight />

                </div>
            <img className='-mt-25' src={img}/>

        </div>
    </div>
  )
}

export default Multipalscards