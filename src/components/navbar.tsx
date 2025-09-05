"use client";

import { HomeIcon, BarChart3, Activity, Search, Bell } from "lucide-react";
import Link from "next/link";
import Button from "@/components/Button";
import Image from "next/image";

export default function Navbar() {
  return (
    <>
      {/* Desktop Navbar */}
      <nav className="hidden lg:flex w-16 xl:w-20 flex-col items-center justify-between py-6 bg-white/90 rounded-[3rem] gap-6 xl:gap-10 shadow-lg">
        <Link href="/">
          <Button className="w-12 h-12 xl:w-16 xl:h-16 rounded-full flex items-center justify-center">
            <HomeIcon className="w-6 h-6 xl:w-8 xl:h-8" />
          </Button>
        </Link>
        <Link href="/stats">
          <Button className="w-12 h-12 xl:w-16 xl:h-16 rounded-full flex items-center justify-center">
            <BarChart3 className="w-6 h-6 xl:w-8 xl:h-8" />
          </Button>
        </Link>
        <Link href="/activity">
          <Button disabled className="w-12 h-12 xl:w-16 xl:h-16 rounded-full flex items-center justify-center">
            <Activity className="w-6 h-6 xl:w-8 xl:h-8" />
          </Button>
        </Link>
        <Link href="/search">
          <Button className="w-12 h-12 xl:w-16 xl:h-16 rounded-full flex items-center justify-center">
            <Search className="w-6 h-6 xl:w-8 xl:h-8" />
          </Button>
        </Link>
        <Link href="/notifications">
          <Button className="w-12 h-12 xl:w-16 xl:h-16 rounded-full flex items-center justify-center">
            <Bell className="w-6 h-6 xl:w-8 xl:h-8" />
          </Button>
        </Link>
        <div className="w-12 h-12 xl:w-14 xl:h-14 rounded-full overflow-hidden">
          <Image
            src="/images/avatar1.png"
            alt="Profile"
            width={80}
            height={80}
            className="object-cover w-full h-full"
          />
        </div>
      </nav>

      {/* Mobile Navbar */}
      <nav className="lg:hidden bg-white/50 backdrop-blur-md shadow-inner rounded-tr-[3rem] rounded-tl-[3rem] flex justify-around items-center py-6 px-2 w-full">
        <Link href="/" className="flex-1 flex justify-center">
          <Button className="w-17 h-17 sm:w-14 sm:h-14 rounded-full flex items-center justify-center">
            <HomeIcon className="w-5 h-5 sm:w-6 sm:h-6" />
          </Button>
        </Link>
        <Link href="/stats" className="flex-1 flex justify-center">
          <Button className="w-17 h-17 sm:w-14 sm:h-14 rounded-full flex items-center justify-center">
            <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6" />
          </Button>
        </Link>
        <Link href="/activity" className="flex-1 flex justify-center">
          <Button disabled className="w-17 h-17 sm:w-14 sm:h-14 rounded-full flex items-center justify-center">
            <Activity className="w-5 h-5 sm:w-6 sm:h-6" />
          </Button>
        </Link>
        <Link href="/search" className="flex-1 flex justify-center">
          <Button className="w-17 h-17 sm:w-14 sm:h-14 rounded-full flex items-center justify-center">
            <Search className="w-5 h-5 sm:w-6 sm:h-6" />
          </Button>
        </Link>
        <Link href="/notifications" className="flex-1 flex justify-center">
          <Button className="w-17 h-17 sm:w-14 sm:h-14 rounded-full flex items-center justify-center">
            <Bell className="w-5 h-5 sm:w-6 sm:h-6" />
          </Button>
        </Link>
          
      </nav>
    </>
  );
}      