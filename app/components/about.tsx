import React from "react";
import Image from "next/image";

const About = () => {
  return (
  <section id="about" className="py-16 text-white">
      <div className="container mx-auto px-4 md:px-0">
  <h2 className="text-3xl font-bold text-center mb-8 text-white">About Me</h2>
        <div className="flex flex-col md:flex-row items-center justify-center md:space-x-8">
          <div className="md:w-1/3 mb-8 md:mb-0">
            <Image
              src="/Me.png" // Replace with your profile picture
              alt="Profile Picture"
              width={250}
              height={300}
              className="rounded-full mx-auto"
            />
          </div>
          <div className="md:w-2/3 text-center md:text-left" style={{ textAlign: 'justify' }}>
            <p className="text-lg mb-4 text-white">
              Hello, I’m Kurth Angelo Espiritu, a dedicated Computer Engineering student at Pamantasan ng Lungsod ng Maynila. I am currently focused on building a strong foundation in the field of technology as I prepare to pursue a career in software and web development.

While I am still in the early stages of my journey, I am actively learning and exploring various areas such as programming, web technologies, and system design. I am committed to continuous growth, and I look forward to creating impactful projects and gaining practical experience that will contribute to my development as a future tech professional.
            </p>
            <div className="flex flex-col md:flex-row justify-center md:justify-start space-y-4 md:space-y-0 md:space-x-8">
              <div>
                <h3 className="font-bold text-white">Contact Details</h3>
                <p>Email: <a href="mailto:kurtangeloespiritu022@gmail.com">kurtangeloespiritu022@gmail.com</a></p>
                <p>Phone: +63 939 770 8497</p>
              </div>
              <div>
                <h3 className="font-bold text-white">Social Media</h3>
                <p>LinkedIn: <a href="https://www.linkedin.com/in/kurth-angelo-espiritu-9076a6376/" target="_blank">Kurth Angelo Espiritu</a></p>
                <p>GitHub: <a href="https://github.com/Ctrl-kurth" target="_blank">Ctrl-kurth</a></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
