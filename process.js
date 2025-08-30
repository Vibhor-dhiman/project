import React from 'react';
import Image from 'next/image';

const CircleProgress = ({ percentage, title, text }) => (
  <div>
    <div className="relative w-40 h-40 mx-auto">
      <svg className="w-full h-full" viewBox="0 0 100 100">
        {/* Background circle */}
        <circle className="text-gray-700" strokeWidth="8" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
        {/* Progress circle */}
        <circle
          className="text-red-600"
          strokeWidth="8"
          strokeDasharray={2 * Math.PI * 45}
          strokeDashoffset={(2 * Math.PI * 45) * (1 - percentage / 100)}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r="45"
          cx="50"
          cy="50"
          transform="rotate(-90 50 50)"
        />
        <text x="50" y="50" fontFamily="Verdana" fontSize="20" textAnchor="middle" alignmentBaseline="middle" fill="white" className="font-bold">
          {percentage}%
        </text>
      </svg>
    </div>
    <h4 className="text-xl font-bold text-white mt-4">{title}</h4>
    <p className="text-gray-400 mt-2">{text}</p>
  </div>
);

const Process = () => {
  return (
    <section className="bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Side: Image and Text */}
        <div className="flex flex-col">
          <div className="flex-grow">
             <Image
              src="/placeholder-process.jpg" // Replace with your image path
              alt="Call center employees working"
              width={700}
              height={700}
              className="object-cover w-full h-full"
            />
          </div>
          <div className="bg-white p-12">
            <h3 className="text-3xl font-bold text-gray-800">We Are Open For Opportunities!</h3>
            <p className="text-gray-600 mt-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.
            </p>
          </div>
        </div>
        {/* Right Side: Dark Panel */}
        <div className="bg-gray-800 p-12 flex flex-col justify-center">
            <p className="text-red-600 font-semibold">Our Process</p>
            <h2 className="text-4xl font-bold text-white mt-2">
              We Are Focused On Making Your Process A Success
            </h2>
            <p className="text-gray-400 mt-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-8 text-center">
              <CircleProgress
                percentage={67}
                title="We Have The Answers To Your Business Questions"
                text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
              />
               <CircleProgress
                percentage={88}
                title="Call Center Is The Solution To Your Outsourcing"
                text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
              />
            </div>
            <div className="mt-10">
               <button className="bg-red-600 text-white font-semibold py-3 px-8 rounded-md hover:bg-red-700 transition duration-300">
                Get Quotation
              </button>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Process;