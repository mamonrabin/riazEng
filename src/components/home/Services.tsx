import React from 'react';
import { GoDotFill } from 'react-icons/go';

const Services = () => {
    return (
        <div className="Container mt-30 mb-20">
            <div className="flex gap-8">
                    <div className="border-t border-gray-200 w-140">
                      <div className="border-r border-gray-200 w-80 mt-[-40px] ml-[-40px] px-20 h-50">
                        <div className="mt-[50px] ml-[-30px] inline-flex items-center justify-center  gap-1 z-20 relative px-4 py-2 ">
                          <GoDotFill className="text-secondary" />
                          <span className="text-sm   font-semibold tracking-widest uppercase ">
                            OUR SERVICES
                          </span>
                        </div>
                      </div>
                    </div>
            
                    <div className="mt-6">
                      <h2 className="text-6xl font-extrabold capitalize leading-16">Explore our <span className="text-secondary">comprehensive interior design</span> services</h2>
                      <p className="w-[80%] mt-6 text-gray-500">
            We specialize in transforming visions into reality. Explore our
            portfolio of innovative architectural and interior design projects
            crafted with precision.
          </p>
                    </div>
                  </div>
        </div>
    );
};

export default Services;