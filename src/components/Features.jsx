import {
  FaRocket,
  FaLaptopCode,
  FaMobileAlt,
  FaShieldAlt,
} from "react-icons/fa";

import FeaturesCard from "./FeaturesCard";
import Button from "./Button";

function Features() {
  const features = [
    {
      icon: <FaRocket />,
      title: "Fast Performance",
      description: "Optimized for speed and smooth user experience.",
    },
    {
      icon: <FaLaptopCode />,
      title: "Modern UI",
      description: "Beautiful interfaces built with React and Tailwind CSS.",
    },
    {
      icon: <FaMobileAlt />,
      title: "Responsive Design",
      description: "Works perfectly on desktop, tablet, and mobile devices.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Secure",
      description: "Focused on secure authentication and clean architecture.",
    },
  ];

  return (
    <section className="bg-black text-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl font-bold text-center mb-4">Why Hire Me?</h1>

        <p className="text-center text-gray-400 mb-14">
          I create modern, fast, and responsive web applications using the
          latest technologies.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <FeaturesCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <Button text="View My Projects" color="bg-blue-600" />
        </div>
      </div>
    </section>
  );
}

export default Features;
