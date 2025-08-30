import React from 'react';
import { FaAward, FaGlobe, FaUsers } from 'react-icons/fa';

const FeatureCard = ({ icon, title, description, isHighlighted }) => (
  <div className={`p-8 rounded-lg ${isHighlighted ? 'bg-red-600 text-white' : 'bg-white shadow-lg'}`}>
    <div className={`text-4xl ${isHighlighted ? 'text-white' : 'text-red-600'}`}>
      {icon}
    </div>
    <h3 className="text-2xl font-bold mt-4">{title}</h3>
    <p className={`mt-2 ${isHighlighted ? 'text-red-100' : 'text-gray-600'}`}>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
    </p>
    <a href="#" className={`mt-4 inline-block font-semibold ${isHighlighted ? 'text-white' : 'text-red-600'}`}>
      Read More →
    </a>
  </div>
);

const Features = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard
            icon={<FaAward />}
            title="Satisfaction Guarantee"
            isHighlighted={true}
          />
          <FeatureCard
            icon={<FaGlobe />}
            title="Multi Language Support"
            isHighlighted={false}
          />
          <FeatureCard
            icon={<FaUsers />}
            title="Professional Stuff"
            isHighlighted={false}
          />
        </div>
      </div>
    </section>
  );
};

export default Features;