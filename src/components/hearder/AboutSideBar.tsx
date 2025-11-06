import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { HiOutlineViewGrid } from "react-icons/hi";
import logo from "@/src/assets/logo/logo.svg";
import Image from "next/image";
import { X } from "lucide-react";
import { galleryList } from "@/src/api/galleryApi";

const AboutSideBar = () => {
  return (
    <Sheet>
      <SheetTrigger>
        <div className="w-14 h-14 rounded-full bg-white/20 border border-white/20 cursor-pointer hover:bg-secondary transition-colors flex items-center justify-center">
          <HiOutlineViewGrid className="text-2xl" />
        </div>
      </SheetTrigger>

      {/* Responsive SheetContent */}
      <SheetContent className="bg-primary  md:max-w-lg p-12">
        <div className="text-white flex items-center justify-between">
          <Image src={logo} alt="logo" width={150} height={150} />
          <SheetClose asChild>
            <p className="w-16 h-16 rounded-full bg-white/8 flex items-center justify-center cursor-pointer hover:text-secondary duration-300">
              <X />
            </p>
          </SheetClose>
        </div>

        <div>
          <h2 className="text-white font-semibold text-3xl py-4">
            We Shape Interior Designs, Crafting Timeless and Inspiring Spaces
          </h2>
          <div className="grid lg:grid-cols-3 gap-2 py-4">
            {
               galleryList.map(gallery =><div key={gallery.id}>
                <Image 
                className="rounded-md"
                src={gallery.image} alt="image" width={250} height={250}/>
               </div>) 
            }
          </div>
        </div>

        <div className="text-white">
            <h2 className="text-xl">Road No-08,Mirpur-01,Dhaka,Bangladesh</h2>
            <p className="text-base font-bold text-secondary pt-2">+8801746770324</p>
            <p className="text-xl font-semibold">almamon757@gmail.com</p>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default AboutSideBar;
