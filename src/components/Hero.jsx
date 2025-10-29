import React from 'react'

const Hero = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center min-h-screen px-6 bg-gradient-to-b from-black to-blue-900 text-white">
      <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-300">
          NxtRole.AI
        </span>{" "}
        <br />
        <span className="text-blue-100">Career Guidance & Roadmap Generator</span>
      </h1>
      <p className="text-lg md:text-xl max-w-2xl mb-10 text-blue-100 leading-relaxed">
        Empowering students and professionals with{" "}
        <span className="font-semibold text-white">AI-driven insights</span> to discover the right
        career path, explore roles, and master the skills to grow.
      </p>
      <button className="bg-white text-blue-900 font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-xl hover:bg-blue-50 transition duration-300">
        Explore Now
      </button>
    </section>
  );
};

export default Hero;


