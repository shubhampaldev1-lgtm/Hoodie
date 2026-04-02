import React from 'react'

import Header from './Header'
import CategorySection from './CategorySection'
import HR from './HR'
import HeroText from './HeroText'
import HeroImage from './HeroImage'
import Socailmedia from './Socailmedia'

const Section1 = () => {
  return (


    <div className='bg-white h-[180vh] w-full'>
        <Header />
        <CategorySection />
        <HR />
        <HeroText />
        <HeroImage />
        <Socailmedia />
    </div>
  );
}

export default Section1