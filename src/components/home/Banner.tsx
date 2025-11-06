"use client";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { bannerList } from "@/src/api/bannerApi";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { GoDotFill } from "react-icons/go";

const Banner = () => {
  const settings = {
    dots: false,
    infinite: true,
    // vertical: true,
    // verticalSwiping: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
  };

  return (
    <div className="w-full mt-[-110px]">
      <Slider {...settings}>
        {bannerList.map((banner) => (
          <div key={banner.id}>
            <div
              className="relative md:py-30 py-25 flex flex-col justify-center items-start text-white bg-cover bg-center"
              style={{
                backgroundImage: `url(${banner.backgroundImage.src})`,
              }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 bg-opacity-10"></div>

              {/* Content goes here */}
              <div className="mt-20">
                <div className="Container">
                  <div className=" inline-flex items-center ml-4 gap-1 z-20 relative px-4 py-2 ">
                    <GoDotFill className="text-secondary" />
                    <span className="text-[10px] font-semibold tracking-widest">
                      FAST AND RELIABLE
                    </span>
                  </div>
                </div>
                <div className="relative z-10 Container  flex items-center  flex-col ">
                  <h1 className="md:text-8xl text-5xl md:text-left text-center  font-black capitalize md:leading-26  lg:w-[95%]">
                    {banner.title}
                  </h1>
                  <div className="relative flex md:items-start items-center md:justify-start justify-center flex-col  lg:mt-20 mt-8">
                    <p className="text-lg font-medium md:text-left text-center  lg:w-[40%]">
                      {banner.description}
                    </p>
                    <div className="inline-flex  group mt-8 items-center justify-center md:justify-between gap-2  px-6 py-2.5  border border-white rounded-full hover:bg-secondary hover:border-secondary duration-300 cursor-pointer">
                      <span className="text-base font-medium">
                        Explore More
                      </span>
                      <span className="w-10 h-10 flex items-center justify-center rounded-full bg-secondary text-white group-hover:rotate-45 duration-300">
                        <ArrowUpRight />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden lg:flex  gap-6 absolute xl:left-[48%] left-[35%] z-20 top-[50%] translate-[-50%,-50%]">
                <div className="backdrop-blur-lg bg-white/10 border border-white/20 shadow-lg rounded-2xl p-12 xl:w-[40%] lg:w-[50%]">
                  <span className="text-5xl font-black">{banner.project}+</span>
                  <h2 className="text-base mt-2">{banner.projectTitle}</h2>
                  <p className="mt-14 font-semibold">
                    {banner.projectDescription}
                  </p>
                </div>

                <div className="">
                  <Image
                    className="rounded-2xl"
                    src={banner.shortImage}
                    alt="image"
                    width={300}
                    height={300}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Banner;
