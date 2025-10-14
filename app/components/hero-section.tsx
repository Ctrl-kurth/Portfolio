import React from 'react';
import TextType from '../components/TextType'; // Adjust the path if needed

const HeroSection = () => {
  return (
    <section className=" h-screen">
      <div className='flex flex-col md:flex-row'>

        <div className='w-full md:w-1/2 h-screen p-8 md:p-20'>
          <div className="flex flex-col justify-center h-full text-black dark:text-white px-2">
            <h1 className='text-4xl md:text-6xl font-bold mb-6'>Hi, I'm Kurth Angelo</h1>

            {/* Typing Animation */}
            <TextType 
              text={[
                "A Computer Engineering student",
                "A web developer",
                "An aspiring software engineer",
                "A tech enthusiast and code learner",
                "A student developer exploring web tech"
              ]}
              typingSpeed={75}
              pauseDuration={2000}
              showCursor={true}
              cursorCharacter="|"
              className="text-lg md:text-2xl text-green-400"
            />

            <p className='pt-10 text-base md:text-xl' style={{ textAlign: 'justify' }}>
              I am a Computer Engineering student in <span className='text-gray-400'>Pamantasan ng Lungsod ng Maynila</span>. Currently working on building my career in the tech industry. I'm eager to learn and grow in areas like programming, systems design, and emerging technologies, as I take steps toward becoming a professional in the field.
            </p>
          </div>
        </div>

        <div className='w-full md:w-1/2'>
          {/* You can put an image or animation here */}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
