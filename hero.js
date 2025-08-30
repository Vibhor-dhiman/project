import React from 'react';
import Image from 'next/image';
import { BsFillPlayCircleFill } from 'react-icons/bs';

const Hero = () => {
  return (
    <section className="bg-gray-50">
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          {/* Text Content */}
          <div>
            <p className="text-red-600 font-semibold">Since 2008</p>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mt-4 leading-tight">
              Find The Right Call Center Service For Your Business
            </h1>
            <p className="text-gray-600 mt-6 text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="mt-8 flex items-center space-x-6">
              <button className="bg-red-600 text-white font-semibold py-3 px-8 rounded-md hover:bg-red-700 transition duration-300">
                Contact Us
              </button>
              <button className="flex items-center text-gray-800 font-semibold">
                <BsFillPlayCircleFill className="text-red-600 text-3xl mr-3" />
                Watch Video
              </button>
            </div>
          </div>
          {/* Image */}
          <div className="hidden lg:block">
            <Image
              src="/placeholder-hero.jpg" // Replace with your image path in the /public folder
              alt="Call Center Agent"
              width={600}
              height={600}
              className="rounded-lg object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;