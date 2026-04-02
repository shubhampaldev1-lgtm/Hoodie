import React from 'react'

const Allitems = ({text}) => {
  return (
    <div>
        <div className=' border-2 h-10 w-34 rounded-3xl mt-1 cursor-pointer flex items-center justify-center hover:bg-orange-500' >
            
            <h2 className=' text-x1 '>{text}</h2>
            
        </div>
    </div>
  )
}

export default Allitems