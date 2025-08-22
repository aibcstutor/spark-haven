import { ArrowUpRight, BarChart3 } from "lucide-react";

export default function FeatureBanners() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-16">
      {/* Left Column */}
      <div className="space-y-4">
        {/* Chatbot Section */}
        <div className="w-full h-[561px] black-bg rounded-[25px] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />
          
          {/* Robot illustration placeholder */}
          <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-blue-400/30 rounded-full blur-3xl" />
          
          {/* Content */}
          <div className="relative p-16 text-white h-full flex flex-col justify-between">
            <div>
              {/* Tags */}
              <div className="flex gap-3 mb-12">
                <span className="px-4 py-2 border border-white rounded-full text-xs">Solutions</span>
                <span className="px-4 py-2 border border-white rounded-full text-xs">Plugins</span>
              </div>
              
              <h2 className="font-dm-sans text-[30px] leading-[35px] font-medium tracking-[-0.9px] max-w-[378px]">
                Transform customer support with intelligent AI chatbots for seamless and effortless service
              </h2>
            </div>
            
            {/* Platform Icons */}
            <div className="flex gap-6 items-center">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                {/* Messenger icon placeholder */}
                <div className="w-6 h-6 bg-white rounded" />
              </div>
              <div className="w-12 h-12 bg-blue-400 rounded-lg flex items-center justify-center">
                {/* Skype icon placeholder */}
                <div className="w-6 h-6 bg-white rounded" />
              </div>
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                {/* Telegram icon placeholder */}
                <div className="w-6 h-6 bg-white rounded" />
              </div>
              <div className="w-12 h-12 bg-indigo-500 rounded-lg flex items-center justify-center">
                {/* Discord icon placeholder */}
                <div className="w-6 h-6 bg-white rounded" />
              </div>
            </div>
            
            {/* CTA Button */}
            <button className="absolute bottom-16 right-16 w-[94px] h-[85px] bg-white rounded-2xl flex items-center justify-center">
              <div className="w-[54px] h-[54px] bg-gray-800 rounded-[20px] flex items-center justify-center">
                <ArrowUpRight className="w-5 h-5 text-white" />
              </div>
            </button>
          </div>
        </div>
      </div>
      
      {/* Right Column */}
      <div className="space-y-4">
        {/* Dashboard Section */}
        <div className="w-full h-[561px] bg-gray-900 rounded-[25px] relative overflow-hidden">
          {/* Background image placeholder */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-700" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-gray-900/80 to-transparent" />
          
          <div className="relative p-16 text-white h-full flex flex-col">
            {/* Chart Icon */}
            <BarChart3 className="w-12 h-12 mb-8" />
            
            <h2 className="font-dm-sans text-[25px] leading-[35px] font-medium tracking-[-0.75px] max-w-[479px] mb-6">
              All-in-One AI solutions dashboard for smarter business insights & innovation.
            </h2>
            
            <p className="text-white/80 text-base leading-[30px] max-w-[417px] mb-auto">
              Explore our comprehensive AI solutions dashboard designed to provide actionable business insights and drive innovation
            </p>
            
            {/* CTA Button */}
            <button className="self-end w-[94px] h-[85px] bg-white rounded-2xl flex items-center justify-center">
              <div className="w-[54px] h-[54px] bg-gray-800 rounded-[20px] flex items-center justify-center">
                <ArrowUpRight className="w-5 h-5 text-white" />
              </div>
            </button>
          </div>
        </div>
        
        {/* OpenAI Integration Section */}
        <div className="w-full h-[358px] bg-gradient-btn-1 rounded-[25px] relative overflow-hidden">
          <div className="absolute inset-0 bg-black/30" />
          
          <div className="relative p-10 text-white h-full flex flex-col justify-between">
            <h2 className="font-dm-sans text-[25px] leading-[35px] font-medium tracking-[-0.75px] max-w-[356px]">
              Unlock your full potential with effortless OpenAI integration solutions
            </h2>
            
            {/* OpenAI Logo placeholder */}
            <div className="self-start bg-white px-4 py-2 rounded text-gray-800 text-sm font-bold">
              OpenAI
            </div>
          </div>
        </div>
        
        {/* 500K+ Happy Clients Card */}
        <div className="w-full h-[181px] bg-gradient-to-r from-purple-600 to-blue-500 rounded-[25px] relative overflow-hidden">
          <div className="absolute inset-0 bg-black/20" />
          
          <div className="relative p-10 text-white h-full flex items-center justify-center">
            <div className="text-center">
              <div className="text-[80px] leading-[35px] font-bold tracking-[-2.4px] text-white">
                500K+
              </div>
              <p className="text-white/90 text-base mt-4">Happy clients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
