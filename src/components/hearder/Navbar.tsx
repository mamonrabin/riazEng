"use client";
import React, { useState } from "react";
import logo from "@/src/assets/logo/logo.svg";
import Image from "next/image";
import { menuList } from "@/src/utilits/menuList";
import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { HiOutlineViewGrid } from "react-icons/hi";
import AboutSideBar from "./AboutSideBar";
import { CgMenuRight } from "react-icons/cg";
import ResponsiveBar from "./ResponsiveBar";

const Navbar = () => {
  const [active, setActive] = useState<string>("");

  return (
    <div className="z-50 relative Container text-white py-6">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div>
          <Image src={logo} alt="logo" width={120} height={120} />
        </div>

        {/* Menu Items */}
        <div className="lg:flex items-center xl:gap-6 gap-3 hidden">
          {menuList.map((item, index) => (
            <li key={index} className="list-none">
              <Link
                href={item.link}
                onClick={() => setActive(item.title)}
                className={`group relative uppercase font-semibold text-sm tracking-wider transition-colors duration-300 ${
                  active === item.title ? "text-secondary" : "text-white"
                }`}
              >
                {item.title}
                {/* Underline animation */}
                <span
                  className={`absolute left-0 -bottom-2 h-[2px] bg-secondary transition-all duration-300 ease-out ${
                    active === item.title
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                ></span>
              </Link>
            </li>
          ))}
        </div>

        {/* Contact & Icons */}
        <div className="lg:flex items-center xl:gap-6 gap-3 hidden">
          <div className="flex items-center gap-2">
            <PhoneCall />
            <div>
              <p className="text-sm">Call Us Phone</p>
              <p className="text-sm font-bold">+8801746770324</p>
            </div>
          </div>

          <div>
            <button className="bg-secondary xl:px-8 px-6 py-4 text-base rounded-full font-semibold hover:bg-red-600 transition-colors">
              Get a Quote!
            </button>
          </div>

          {/* <div className="w-14 h-14 rounded-full bg-white/20 border border-white/20 cursor-pointer hover:bg-secondary transition-colors  flex items-center justify-center">
            <HiOutlineViewGrid className="text-2xl " />
          </div> */}
          <AboutSideBar/>
        </div>


        <div className="lg:hidden">
           <ResponsiveBar/>

        </div>
      </div>
    </div>
  );
};

export default Navbar;
