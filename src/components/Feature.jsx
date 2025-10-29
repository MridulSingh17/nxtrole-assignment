import React from "react";
import Card from "./Card";

const Features = () => {
  return (
    <div className="bg-white text-gray-900 py-20 px-6">
      <h2 className="text-4xl font-extrabold text-center mb-14 text-blue-700">
        Explore Powerful Features
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
        <Card
          title="Career Recommendations"
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque eget neque a dui placerat tristique."
        />
        <Card
          title="Course Recommendations"
          description="Integer et mauris nisi. Praesent lobortis laoreet urna eu lacinia."
        />
        <Card
          title="Skill Gap Analysis"
          description="Aenean rhoncus a ligula ut rhoncus."
        />
        <Card
          title="Personalized Roadmap"
          description="Nulla augue enim, euismod sed massa vel, sollicitudin interdum orci."
        />
      </div>
    </div>
  );
};

export default Features;
