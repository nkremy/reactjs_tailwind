import React from 'react'
import assets from '../assets/assets';
import Title from './Title';

const Services = () => {

    const services = [
        { title: "Web Development", description: "Building responsive and dynamic websites.",icon:assets.ads_icon },
        { title: "Mobile App Development", description: "Creating user-friendly mobile applications.",icon:assets.marketing_icon },
        { title: "UI/UX Design", description: "Designing intuitive user interfaces and experiences.",icon:assets.content_icon },
        { title: "Digital Marketing", description: "Promoting brands through digital channels.",icon:assets.social_icon },
    ];

  return (
    <div id='services' className= {'relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'}> 
      <img src={assets.bgImage2} alt="" className='absolute
      -top-110 -left-70 -z-1 dark:hidden' />
      <Title title={"How can we help?" } desc={"From strategy to execution, we craft digital solutions that move your business forward."} />
    </div>
  )
}

export default Services
