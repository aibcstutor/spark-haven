import { ArrowUpRight, Play, TrendingUp } from "lucide-react";

export default function Hero() {
  return (
    <section className="flex flex-col lg:flex-row gap-8 mt-8">
      {/* Left Side - Text Content and Cards */}
      <div className="flex-1 space-y-8">
        {/* Main Heading */}
        <div className="max-w-[782px]">
          <h1 className="font-sora text-3xl md:text-5xl lg:text-[60px] leading-tight md:leading-[60px] lg:leading-[70px] font-normal text-gray-900 tracking-[-1.8px]">
            Transforming industries with cutting-edge AI solutions, empowering businesses
          </h1>
          
          {/* Discover Button */}
          <button className="mt-8 bg-red-500 text-white px-8 py-4 rounded-2xl flex items-center gap-2 text-sm font-medium">
            Discover
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
        
        {/* Feature Cards Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* How we're making an impact card */}
          <div className="w-full lg:w-[420px] h-[275px] bg-gradient-btn-1 rounded-[25px] relative overflow-hidden">
            <div className="absolute inset-0 bg-black/40 rounded-[25px]" />
            <div className="relative p-10 text-white h-full flex flex-col justify-between">
              <h3 className="font-sora text-[25px] leading-[35px] font-normal tracking-[-0.75px] max-w-[218px]">
                How we're making an impact
              </h3>
              <div>
                <div className="font-sora text-[60px] leading-[35px] font-bold tracking-[-1.8px] gradient-text-1">
                  500K
                </div>
                <p className="text-white/90 text-sm mt-4">Active users every day</p>
              </div>
            </div>
          </div>
          
          {/* Transforming the way you think card */}
          <div className="w-full lg:w-[420px] h-[274px] bg-gradient-3 rounded-[25px] relative overflow-hidden">
            <div className="absolute right-0 top-0 w-[294px] h-[295px]">
              {/* Sphere graphic */}
              <div className="absolute inset-0 bg-white/20 rounded-full" />
            </div>
            {/* X Logo */}
            <div className="absolute right-8 top-1/2 transform -translate-y-1/2">
              <svg className="w-[123px] h-[129px] fill-white" viewBox="0 0 123 129">
                <path d="M28.1493 42.1731L0 0.0347772L31.209 0L59.3582 42.1731H28.1493Z" />
                <path d="M120.552 0H91.1791L0 129H33.0448L120.552 0Z" />
                <path d="M91.1791 129L64.2537 87.4471H94.2388L123 129H91.1791Z" />
              </svg>
            </div>
            
            <div className="relative p-10 text-white h-full flex flex-col justify-between">
              <h3 className="font-sora text-[25px] leading-[35px] font-normal tracking-[-0.75px] max-w-[225px]">
                Transforming the way you think with Aiero Startup
              </h3>
              
              <div className="flex items-center gap-2 text-sm">
                <span>Explore more</span>
                <div className="w-[111px] h-[1px] bg-white" />
                <ArrowUpRight className="w-3 h-3" />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Right Side - Main Hero Image */}
      <div className="w-full lg:w-[907px] h-[400px] lg:h-[855px] bg-gray-300 rounded-[25px] relative overflow-hidden">
        {/* Placeholder for hero image */}
        <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500" />
        
        {/* Watch reels overlay */}
        <div className="absolute bottom-4 right-4 w-[500px] h-[174px] bg-white/90 backdrop-blur-md rounded-[25px] p-4 flex gap-4">
          <div className="w-[190px] h-[157px] bg-blue-500 rounded-[20px] relative overflow-hidden flex items-center justify-center">
            <Play className="w-8 h-8 text-white fill-white" />
          </div>
          
          <div className="flex-1 flex flex-col justify-center">
            <div className="text-[50px] font-sora font-semibold leading-[35px] tracking-[-1.5px] gradient-text-3">
              350+
            </div>
            <p className="text-gray-700 text-xl font-sora tracking-[-0.6px] mt-2">
              Creative specialist in our team
            </p>
          </div>
        </div>
        
        {/* Innovating with Neural Networks overlay */}
        <div className="absolute bottom-20 left-20">
          <h2 className="font-sora text-[40px] leading-[40px] font-semibold tracking-[-1.2px] text-white max-w-[237px]">
            Innovating with Neural Networks
          </h2>
        </div>
      </div>
    </section>
  );
}
