import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="flex flex-col lg:flex-row mt-16 min-h-[400px] lg:h-[793px] gap-4 lg:gap-0">
      {/* Left Side - Testimonial */}
      <div className="w-full lg:w-[1119px] bg-ai-dark rounded-[25px] relative p-8 lg:p-16 flex flex-col justify-between min-h-[400px] lg:h-auto">
        {/* Quote Marks */}
        <div className="flex gap-4 mb-8">
          <div className="w-3 h-10 bg-white rounded-full transform rotate-[30deg]" />
          <div className="w-3 h-7 bg-white rounded-full transform rotate-[30deg]" />
        </div>

        {/* Testimonial Text */}
        <div className="flex-1 flex items-center">
          <blockquote className="font-sora text-[25px] leading-[35px] font-normal text-white tracking-[-0.75px] max-w-[849px]">
            "Working with Aiero has been a game-changer for our business. Their AI solutions have revolutionized our operations, enabling us to automate repetitive tasks and make data-driven decisions with ease. We couldn't be happier with the results."
          </blockquote>
        </div>

        {/* Attribution */}
        <div className="mb-8">
          <p className="text-white/80 text-base leading-[35px]">
            - John Anderson, CEO of XYZ Company
          </p>
        </div>

        {/* Navigation */}
        <div className="self-start bg-white rounded-full px-8 py-4 flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ChevronLeft className="w-5 h-5 text-gray-800" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ChevronRight className="w-5 h-5 text-gray-800" />
          </button>
        </div>
      </div>

      {/* Right Side - Stats and Info */}
      <div className="w-full lg:w-[740px] bg-gradient-3 rounded-[25px] relative overflow-hidden min-h-[400px] lg:h-auto">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-50">
          <div className="w-full h-full bg-gradient-to-br from-ai-teal to-ai-light-blue" />
        </div>

        <div className="relative p-16 h-full flex flex-col justify-between text-white">
          {/* Section Label */}
          <p className="text-white/80 text-sm tracking-wider mb-8">[ testimonials ]</p>

          {/* Main Heading */}
          <h2 className="font-sora text-[60px] leading-[70px] font-normal tracking-[-3px] max-w-[656px] mb-auto">
            Discover what our clients have to say about our AI solutions
          </h2>

          {/* Stats */}
          <div className="mt-auto">
            <div className="text-[100px] leading-[50px] font-bold tracking-[-5px] text-cyan-300 mb-4">
              250+
            </div>
            <p className="text-white font-semibold text-xl">Happy clients</p>
          </div>
        </div>
      </div>
    </section>
  );
}
