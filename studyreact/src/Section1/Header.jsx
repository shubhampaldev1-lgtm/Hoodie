import { Menu } from "lucide-react";
import { User } from "lucide-react";
import { ShoppingBasket } from "lucide-react";
import {  useState } from "react";
const Header = () => {

let [open,setOpen] = useState(false)



 return (
   <div className='flex justify-between pt-8 '>
      
        <div className='   ml-36 pt-3 flex items-center justify-center'>
            <div>
            <Menu  className='w-9 h-8'
             onClick={()=> setOpen(true)}
            />

            </div>
            </div>
        <div>
            <h1 className='text-5xl ml-30'>HOODIE</h1>
        </div>
        {open && (
        <div 
          className="fixed inset-0  bg-opacity-50"
          onClick={() => setOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full w-64 bg-white shadow-lg
        transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
      `}>
        
        <div className="p-5">
          <h2 className="text-xl font-bold mb-6">Menu</h2>

          <ul className="space-y-4">
            <li className="cursor-pointer hover:text-red-500">About</li>
            <li className="cursor-pointer hover:text-red-500">Help</li>
            <li className="cursor-pointer hover:text-red-500">Contact Us</li>
          </ul>

          <button 
            onClick={() => setOpen(false)}
            className="mt-6 bg-black text-white px-4 py-2 rounded"
          >
            Close
          </button>
        </div>

      </div>





        <div className=' flex'>

            <div className='pt-3 cursor-pointer relative z-50' 
            
              
              
          
             ><User className='w-9 h-8'  /></div>
            
        <div className=' '>
        <div className='mx-34 pt-3'>
          <ShoppingBasket className='w-9 h-8'/>
          </div>
        </div>
        </div>

    </div>
  )
}

export default Header