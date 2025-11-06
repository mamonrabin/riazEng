import React from "react";
import { GoDotFill } from "react-icons/go";
import about01 from "@/src/assets/image/about-1.jpg";
import about02 from "@/src/assets/image/about-2.jpg";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import aboutImage from "@/src/assets/image/aboutBackground.png";

const About = () => {
  return (
    <div className="Container mt-20 relative bg-[#F7F7F7]">
      <div className="inline-flex items-center justify-center ml-[-30px]  gap-1 z-20 relative px-4 py-2 ">
        <GoDotFill className="text-secondary" />
        <span className="text-sm   font-semibold tracking-widest uppercase ">
          Started In 1989
        </span>
      </div>
      <h2 className="text-6xl font-black w-[70%] capitalize mt-2 leading-18">
        We Shape{" "}
        <span className="text-secondary">
          Interior Designs, Crafting Timeless
        </span>{" "}
        and Inspiring Spaces
      </h2>

      <div className="flex items-center justify-center">
        <div>
          <Image
            className="rounded-md mt-8 z-50 relative"
            src={about02}
            alt="about1"
            width={300}
            height={300}
          />
        </div>
        <div className="right-20 top-0 absolute">
          <Image
            className="rounded-md"
            src={about01}
            alt="about1"
            width={400}
            height={400}
          />
          <p className="w-100 py-4 text-gray-500 line-clamp-5">
            We believe that every space has the power to inspire, and that great
            design brings that inspiration to life. Our mission is to craft
            environments that stir creativity, evoke emotion, and reflect the
            essence of those who inhabit them.
          </p>

          <div className="inline-flex  group mt-4 items-center justify-center md:justify-between gap-2  px-6 py-2.5  border border-[#262626]/40 rounded-full hover:bg-secondary hover:border-secondary duration-300 cursor-pointer">
            <span className="text-base font-medium group-hover:text-white duration-300">Learn More</span>
            <span className="w-10 h-10 flex items-center justify-center rounded-full bg-secondary text-white group-hover:rotate-45 duration-300">
              <ArrowUpRight />
            </span>
          </div>
        </div>
      </div>

      <div className="bottom-0 left-0 absolute">
        <Image
          
          src={aboutImage}
          alt="about background"
          width={800}
          height={700}
        />
      </div>
    </div>
  );
};

export default About;
