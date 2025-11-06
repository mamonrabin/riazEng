"use client";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ArrowUpRight, Menu, MoveRight, X } from "lucide-react";
import logo from "@/src/assets/logo/logo.svg";
import Image from "next/image";
import Link from "next/link";
import { menuList } from "@/src/utilits/menuList";
import { useState } from "react";
import { CgMenuRight } from "react-icons/cg";

const ResponsiveNav = () => {
  const [open, setOpen] = useState(false);

  const handleLinkClick = () => {
    setOpen(false); // close menu on link click
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger>
        <CgMenuRight className="text-2xl hover:text-secondary cursor-pointer duration-300" />
      </SheetTrigger>

      <SheetContent className="w-full" side="left">
        <div className="border-b border-[#5957E5]/20 bg-[#0A3840] p-8 flex items-center justify-between">
          <Image src={logo} alt="logo" width={100} height={100} />
          <SheetClose asChild>
            <p className="w-10 h-10 rounded-full text-white bg-white/8 flex items-center justify-center cursor-pointer hover:text-secondary duration-300">
              <X size={16} />
            </p>
          </SheetClose>
        </div>

        <div className="flex flex-col gap-4 font-semibold uppercase md:p-10 p-8">
          {menuList.map((item, index) => (
            <li key={index} className="list-none group text-[#262626]/80">
              <Link
                href={item.link}
                onClick={handleLinkClick} // 👈 close on click
                className="relative uppercase text-sm tracking-wider flex items-center justify-between"
              >
                <span className="group-hover:translate-x-4 group-hover:text-secondary duration-300">
                  {item.title}
                </span>
                <span className="group-hover:-translate-x-4 group-hover:text-secondary duration-300">
                  <MoveRight />
                </span>
              </Link>
            </li>
          ))}

          <Link href="/contact">
            <div
              onClick={handleLinkClick}
              className="flex items-center justify-center mt-8 gap-1 bg-secondary text-white px-4 py-4 cursor-pointer uppercase text-sm tracking-wider font-medium"
            >
              <span>Get A Quote</span>
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default ResponsiveNav;
