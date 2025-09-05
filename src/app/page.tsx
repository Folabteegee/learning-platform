"use client";

import Image from "next/image";
import { Upload, Award, BookOpen } from "lucide-react";
import RootLayout from "@/app/layout";

export default function Home() {
  return (
    <RootLayout>
      <div className="min-h-[100svh] w-full sm:w-[93svw] flex flex-col lg:flex-row gap-4 sm:gap-6 px-4 sm:px-6 py-4 sm:py-6 box-border">
        {/* Left Sidebar - Full height on desktop */}
        <aside className="w-full lg:w-72 lg:h-[calc(100svh-3rem)] bg-white/90 shadow-lg rounded-xl lg:rounded-[3rem] p-4 sm:p-6 flex flex-col gap-4 sm:gap-6">
          {/* Profile */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm text-gray-500">Welcome back</p>
              <h2 className="font-semibold text-black sm:text-lg">Tunji Adewale</h2>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden">
              <Image
                src="/images/avatar1.png"
                alt="Profile"
                width={80}
                height={80}
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          {/* XP Progress */}
          <div>
            <p className="font-medium text-sm text-black">Level 5 Learner</p>
            <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3 mt-1 sm:mt-2">
              <div className="bg-blue-500 h-full rounded-full w-3/4"></div>
            </div>
            <p className="text-xs text-gray-500 mt-1">750 / 1000 XP</p>
          </div>

          {/* Badges - Hidden on small mobile */}
          <div className="hidden sm:block mt-auto pt-2">
            <p className="font-medium mb-2 text-sm sm:text-base">Badges</p>
            <div className="flex gap-2">
              <Award className="text-yellow-500 w-6 h-6 sm:w-8 sm:h-8" />
              <Award className="text-green-500 w-6 h-6 sm:w-8 sm:h-8" />
              <Award className="text-blue-500 w-6 h-6 sm:w-8 sm:h-8" />
            </div>
          </div>
        </aside>

        {/* Middle Content - Full height on desktop */}
        <section className="flex-1 lg:h-[calc(100svh-3rem)] bg-grayscale backdrop-blur-sm relative sm:rounded-tr-[5rem] sm:rounded-bl-[5rem] shadow-lg p-4 sm:p-6 lg:p-8 flex flex-col overflow-hidden">
          {/* Decorative Corners - Smaller on mobile */}
          <div className="pointer-events-none absolute top-0 left-0 w-12 h-12 sm:w-20 sm:h-20 lg:w-32 lg:h-32 bg-blue-500 rounded-br-xl sm:rounded-br-[2rem] lg:rounded-br-[3.5rem]"></div>
          <div className="pointer-events-none absolute bottom-0 right-0 w-12 h-12 sm:w-20 sm:h-20 lg:w-32 lg:h-32 bg-blue-500 rounded-tl-xl sm:rounded-tl-[2rem] lg:rounded-tl-[3.5rem]"></div>

          <h2 className="font-semibold text-white text-base sm:text-lg lg:text-xl z-10 mb-4 sm:mb-6">
            Choose a Quiz Category
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 text-black gap-3 sm:gap-4 z-10 overflow-auto">
            {["Microbiology", "Botany", "Physics", "Arts", "Mathematics", "Chemistry"].map(
              (subject, i) => (
                <div
                  key={i}
                  className="bg-blue-50 hover:bg-blue-200 cursor-pointer rounded-lg  sm:rounded-xl p-3 sm:p-4 flex flex-col items-center text-center transition"
                >
                  <BookOpen className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-blue-600 mb-1 sm:mb-2" />
                  <span className="font-medium text-xs sm:text-sm">{subject}</span>
                </div>
              )
            )}
          </div>
        </section>

        {/* Right Column - AI Upload - Full height on desktop */}
        <section className="w-full lg:w-80 lg:h-[calc(100svh-3rem)] bg-black/90 backdrop-blur-md text-white rounded-xl sm:rounded-[2rem] lg:rounded-[3rem] shadow-lg p-4 sm:p-6 lg:p-8 flex flex-col items-center justify-center">
          <h2 className="text-base sm:text-lg lg:text-xl font-bold mb-1 sm:mb-2">AI Study Assistant</h2>
          <p className="text-gray-300 text-xs sm:text-sm text-center mb-4 sm:mb-6">
            Upload your notes or textbooks and let AI generate smart questions for you.
          </p>
          <label className="w-full inline-flex flex-col items-center justify-center bg-white text-black border-2 border-dashed border-gray-300 rounded-lg sm:rounded-xl p-4 sm:p-6 lg:p-8 cursor-pointer hover:border-blue-400 transition">
            <Upload className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 mb-1 sm:mb-2" />
            <span className="text-xs sm:text-sm font-medium">Click to upload PDF/Docx</span>
            <input type="file" className="hidden" accept=".pdf,.doc,.docx" />
          </label>
        </section>
      </div>
    </RootLayout>
  );
}