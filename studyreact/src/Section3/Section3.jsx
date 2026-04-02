import React from 'react'
import Twocards from './Twocards'
import hoodies from '../assets/hoodies.png'; // relative path
import Twotext from './Twotext';
import Fullwinter from './Fullwinter';
import Stylecards from './Stylecards';

const Section3 = () => {
    const twodata = [
        { img:hoodies,  
        
    },
    { img:hoodies,  
        
    },

    ];

    const textdata =[
        { number:'01',
            heading:'SWEATSHIRT',
            paragrap:'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Pariatur eos sunt doloribus ad eius libero.',

        },
        { number:'02',
            heading:'ATHLETIC',
            paragrap:'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Pariatur eos sunt doloribus ad eius libero.',

        },

    ];
  return (
    <div className='bg-white h-[200vh] w-full'>
    
        
<div className='flex items-center justify-center gap-4'>
    { twodata.map((elem,)=>(
    <Twocards  img={elem.img}/>
    ))}

</div>
<div className='flex items-center justify-center gap-[1.3vw] mt-[1vw]'>
    {textdata.map((elem,) =>(
        <Twotext  number={elem.number} heading={elem.heading} paragrap={elem.paragrap}/>
    )
    )}
</div>
<Fullwinter />
<Stylecards />

    </div>
  )
}

export default Section3