import { experienceList } from "@/src/api/experienceApi";
import ExperienceCard from "@/src/cards/ExperienceCard";
import bgImage from "@/src/assets/image/bg01.png"
import { GoDotFill } from "react-icons/go";
import Image from "next/image";

const Experience = () => {
  return (
    <div className="Container mt-30 relative bg-[#f6f6f6]">
      <div className="flex gap-8 relative z-10">
        <div className="border-t border-gray-200 w-100">
          <div className="border-r border-gray-200 w-80 mt-[-40px] ml-[-40px] px-20 h-50">
            <div className="mt-[50px] ml-[-30px] inline-flex items-center justify-center  gap-1 z-20 relative px-4 py-2 ">
              <GoDotFill className="text-secondary" />
              <span className="text-sm   font-semibold tracking-widest uppercase ">
                Who we are
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-6xl font-extrabold capitalize leading-16">Experience <span className="text-secondary">the art of Interior</span> Design</h2>
          <p className="w-[80%] mt-6 text-gray-500">
            We specialize in transforming visions into reality. Explore our
            portfolio of innovative architectural and interior design projects
            crafted with precision.
          </p>
        </div>
      </div>

      <div className="top-[-20px] left-60  absolute">
        <Image src={bgImage.src} alt="Background" width={800} height={800} className="w-full object-cover"/>
      </div>


      <div className="grid lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-12 mt-18">
         {
            experienceList.map(experience => <ExperienceCard key={experience.id} experience={experience}/>)
         }
      </div>
    </div>
  );
};

export default Experience;
