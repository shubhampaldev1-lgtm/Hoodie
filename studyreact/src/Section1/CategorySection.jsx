import React from 'react'
import { ChevronDown } from "lucide-react";
import { Search } from "lucide-react";

const CategorySection = () => {
  return (
    <div className='flex'>
        <div className=' h-30 w-174 mx-30  flex justify-center items-center'>
        <div className='border-2 h-10 w-50 rounded-full flex items-center hover:bg-orange-500 cursor-pointer '>
            <h3 className='mx-3 '>CATEGORIES</h3> 
            <div><ChevronDown className='mx-10'/></div>
        </div>
        <div className='border-2 h-10 w-50 rounded-full flex items-center hover:bg-orange-500  '>
            <h3 className='mx-3 cursor-pointer'>PRODUCT</h3>
            <div>
            <ChevronDown  className='mx-10'/>
            </div>
        </div>
        <div className='border-2 h-10 w-50 rounded-full flex items-center hover:bg-orange-500  '>
            <h3 className='mx-3 '>SEARCH...</h3>
            <div>
            <Search className='mx-10 cursor-pointer' />
            </div>
        </div>
        </div>
        <div className=' h-30 w-177 ml-34  flex justify-center items-center'>
            <div className='border-2 h-10 w-20 rounded-full flex items-center justify-center  hover:bg-orange-500  '>
                <h3 className='cursor-pointer'>MAN</h3>
            </div>
            <div className='border-2 h-10 w-22 rounded-full flex items-center justify-center hover:bg-orange-500  '>
                <h3 className='cursor-pointer'>WOMAN</h3>
            </div>
            <div className='border-2 h-10 w-28 rounded-full flex items-center justify-center hover:bg-orange-500  '>
                <h3 className='cursor-pointer'>CHILDERNS</h3>
            </div>
            <div className='border-2 h-10 w-25 rounded-full flex items-center justify-center hover:bg-orange-500   '>
                <h3 className='cursor-pointer'>POUPLAR</h3>
            </div>
        </div>


    </div>
  )
}

export default CategorySection