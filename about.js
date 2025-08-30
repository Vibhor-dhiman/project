import React from 'react';
import Image from 'next/image';
import { FiHeadphones, FiFileText } from 'react-icons/fi';

const ProgressBar = ({ label, percentage }) => (
  <div className="w-full mt-4">
    <div className="flex justify-between items-center mb-1">
      <span className="font-semibold text-gray-700">{label}</span>
      <span className="text-sm font-semibold text-red-600">{percentage}%</span>
    </div>
    <div className="w-full bg-gray-200 rounded-full h-2.5">
      <div className="bg-red-600 h-2.5 rounded-full" style={{ width: `${percentage}%` }}></div>
    </div>
  </div>
);

const About = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <p className="text-red-600 font-semibold">About Us</p>
            <h2 className="text-4xl font-bold text-gray-800 mt-2">
              We Are The Best Call Center Service For Your Business
            </h2>
            <p className="text-gray-600 mt-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="flex items-start space-x-4">
                <FiHeadphones className="text-red-600 text-3xl mt-1" />
                <div>
                  <h4 className="font-bold text-lg">24/7 Customer Support</h4>
                  <p className="text-gray-500 text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <FiFileText className="text-red-600 text-3xl mt-1" />
                <div>
                  <h4 className="font-bold text-lg">Delivery Report</h4>
                  <p className="text-gray-500 text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </div>
              </div>
            </div>
            <div className="mt-6">
              <ProgressBar label="Communication" percentage={82} />
              <ProgressBar label="Chat Support" percentage={95} />
            </div>
            <button className="mt-8 bg-gray-800 text-white font-semibold py-3 px-8 rounded-md hover:bg-gray-900 transition duration-300">
              More About Us
            </button>
          </div>
          {/* Image with Overlay */}
          <div className="relative">
            <Image
              src="/placeholder-about.jpg" // Replace with your image path
              alt="Team of call center agents"
              width={550}
              height={550}
              className="rounded-lg object-cover"
            />
            <div className="absolute bottom-8 right-8 bg-white p-6 rounded-lg shadow-xl text-center">
              <p className="text-4xl font-bold text-red-600">690+</p>
              <p className="text-gray-600 font-medium">Happy Clients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;