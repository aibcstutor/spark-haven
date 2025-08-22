import { useState } from "react";
import { ArrowUpRight, GitBranch, BarChart3, TrendingUp } from "lucide-react";

const tabs = [
  {
    id: "rpa",
    title: "Robotic Process Automation (RPA)",
    icon: <GitBranch className="w-12 h-12 text-gray-400" />,
    active: false
  },
  {
    id: "data",
    title: "Data Analysis and Visualization", 
    icon: <BarChart3 className="w-12 h-12 text-gray-400" />,
    active: false
  },
  {
    id: "research",
    title: "Insightful market research for strategic business decisions",
    icon: <TrendingUp className="w-12 h-12 text-blue-500" />,
    active: true
  }
];

export default function Capabilities() {
  const [activeTab, setActiveTab] = useState("research");

  return (
    <section className="bg-ai-dark rounded-[25px] py-20 px-16 mt-16">
      {/* Section Header */}
      <div className="text-center mb-16">
        <p className="text-white/70 text-sm tracking-wider mb-8">[possibilities]</p>
        <h2 className="font-sora text-[60px] leading-[70px] font-normal text-white tracking-[-3px] max-w-[746px] mx-auto">
          Cutting-edge capabilities of our AI solutions
        </h2>
      </div>

      {/* Tabs and Content */}
      <div className="max-w-[1331px] mx-auto">
        {/* Tab Buttons */}
        <div className="flex gap-4 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-[432px] h-[147px] rounded-[25px] border border-gray-600 p-8 flex items-center gap-6 transition-all ${
                activeTab === tab.id 
                  ? 'bg-gray-700 border-blue-500' 
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              {tab.icon}
              <span className={`font-sora text-xl leading-[25px] tracking-[-0.6px] ${
                activeTab === tab.id ? 'text-white' : 'text-gray-400'
              }`}>
                {tab.title}
              </span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="bg-gray-800 border border-gray-600 rounded-[25px] p-8 min-h-[653px] flex">
          {/* Left Side - Image */}
          <div className="w-[522px] h-[629px] bg-gray-600 rounded-[25px] relative overflow-hidden mr-8">
            {/* Placeholder for content image */}
            <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600" />
            
            {/* Person image placeholder */}
            <div className="absolute bottom-0 right-0 w-[400px] h-[500px] bg-gradient-to-t from-blue-400 to-transparent opacity-80" />
          </div>

          {/* Right Side - Content */}
          <div className="flex-1 pl-8">
            <h3 className="font-sora text-[40px] leading-[45px] font-normal text-white/95 tracking-[-1.2px] mb-8 max-w-[588px]">
              Insightful market research for strategic business decisions
            </h3>

            <div className="mb-12">
              <p className="text-white font-semibold text-base leading-[30px] mb-4 max-w-[595px]">
                Artificial Intelligence refers to the development of computer systems that can perform tasks that would typically require human intelligence. It involves the creation of algorithms and models that enable machines to learn, reason, perceive, and make decisions.
              </p>
              <p className="text-white/80 text-base leading-[30px] max-w-[595px]">
                There are generally two types of AI: Narrow or Weak AI, which is designed to perform specific tasks, and General or Strong AI, which possesses human-level intelligence and can handle a wide range of tasks.
              </p>
            </div>

            {/* CTA Button */}
            <button className="border border-transparent bg-gradient-to-r from-ai-purple to-ai-cyan bg-clip-border rounded-2xl px-6 py-4 relative inline-flex items-center gap-2 text-sm text-white font-medium">
              <div className="absolute inset-[1px] bg-gray-800 rounded-2xl flex items-center justify-center px-6 py-3">
                <span className="mr-8">Explore more</span>
                <ArrowUpRight className="w-3 h-3" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
