import React from 'react'
import Addsline from './Addsline'
import Addcontainer from './Addcontainer'
import hoodies from '../assets/hoodies.png'; // relative path
import oversizehoodies from '../assets/oversizehoodies.png';
import girlswears from '../assets/girlswears.png';
import Ourcollection from './Ourcollection';
import Allitems from './Allitems';
import Multipalscards from './Multipalscards';


 const Section2 = ({}) => {



    const Cards = [{ img:hoodies,

    },
    { img:oversizehoodies,

    },
    {img:girlswears,
    },

    ];
    console.log(Cards);
    const boxs = [
        { text:'HOODIE',

    },
    { text:'CAPS & BAGS',

    },
    { text:'OUTWEAR',

    },
    { text:'SHOES',

    },
    { text:'POPULER',

    },
];
console.log(boxs);

const Multicardsdata = [
    { img: girlswears,
},
{ img: girlswears,
},
{ img: girlswears,
},
{ img: girlswears,
},
{ img: girlswears,
},
{ img: girlswears,
},
{ img: girlswears,
},
];
console.log(Multicardsdata);
  return (
<div className='bg-white h-[200vh] w-full'>
<Addsline />

<div className="flex  justify-center space-x-4">
  {Cards.map((elem, index) => (
    <Addcontainer key={index} img={elem.img} text={elem.text} />
  ))}
</div>
<Ourcollection />
<div className=' flex items-center justify-center'>
    {boxs.map((elem,) => (
<Allitems  text={elem.text}/>

    )
)}
</div>
<div className='w-full mt-[8vw] overflow-x-auto overflow-y-hidden hide-x-scrollbar '>

<div className='flex '>
    {Multicardsdata.map((elem,)=>(
<Multipalscards  img={elem.img}/>
    ))}

</div>
</div>

</div>

  )
}
export default Section2