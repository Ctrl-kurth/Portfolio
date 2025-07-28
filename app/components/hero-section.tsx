import React from 'react';

const HeroSection = () => {
  return (
    <section className="bg-black h-screen ">
      <div className='flex flex-col md:flex-row'>

        <div className='w-full md:w-1/2 h-screen p-8 md:p-20'>
        <div className="flex flex-col justify-center h-full  text-white px-2">
      <h1 className='text-5xl md:text-9xl'>Kurth Angelo Espiritu</h1>
      <p className='pt-10 text-lg md:text-2xl' style={{ textAlign: 'justify' }}>I am Computer Engineering student in <span className='text-gray-400'>Pamantasan ng Lungsod ng Maynila</span>. Currently working on building my career in the tech industry. I'm eager to learn and grow in areas like programming, systems design, and emerging technologies, as I take steps toward becoming a professional in the field. </p>

      </div>
        </div>
        <div className='w-full md:w-1/2'>
          
        </div>
      </div>
     
    </section>
  );  
};

export default HeroSection;
