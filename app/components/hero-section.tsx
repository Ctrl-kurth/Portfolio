import React from 'react';

const HeroSection = () => {
  return (
    <section className="bg-black h-screen ">
      <div className='flex'>

        <div className='w-1/2 h-screen p-20'>
        <div className="flex flex-col justify-center h-full  text-white px-2">
      <h1 className='text-9xl'>Kurth Angelo Espiritu</h1>
      <p className='pt-10 text-2xl'>I am Computer Engineering student in <span className='text-gray-400'>Pamantasan ng Lungsod ng Maynila</span>. Currently working on building my career in the tech industry. I'm eager to learn and grow in areas like programming, systems design, and emerging technologies, as I take steps toward becoming a professional in the field. </p>

      </div>
        </div>
        <div className='w-1/2'>
          
        </div>
      </div>
     
    </section>
  );  
};

export default HeroSection;
