import React from "react";

const About = () => {
  return (
    <div className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1">
          <h2 className="text-4xl font-bold text-blue-700 mb-6">
            About NxtRole.AI
          </h2>
          <p className="text-gray-800 text-base leading-relaxed">
            At <span className="text-blue-700 font-semibold">NxtRole.AI</span>,
            we're building smarter career journeys through AI-driven insights
            and recommendations. Our mission is to help students and
            professionals explore the right career paths, close their skill
            gaps, and follow a clear, personalized roadmap toward success.  
            <br />
            <br />
            With the right data, guidance, and tools — we make it easier to
            understand where you stand today and where you can go next.
          </p>
        </div>

        <div className="flex-1 flex justify-center">
          <img
            src="/illustration 2.jpg" 
            alt="About NxtRole.AI"
            className="w-full max-w-md rounded-3xl  hover:shadow-blue-200 transition-shadow duration-300"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
