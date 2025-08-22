import { Search, Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full bg-white rounded-[25px] px-4 lg:px-6 py-5 shadow-sm">
      <div className="flex items-center justify-between">
        {/* Menu Icon */}
        <Menu className="w-5 h-5 text-ai-dark lg:block" />

        {/* Logo */}
        <div className="ml-4 lg:ml-20">
          <h1 className="text-xl lg:text-[27px] font-normal text-ai-dark">AIero</h1>
        </div>

        {/* Navigation Menu */}
        <nav className="hidden lg:flex items-center space-x-8 bg-gray-50 px-6 py-2 rounded-lg">
          <div className="flex items-center bg-ai-dark px-6 py-2 rounded-lg">
            <span className="text-white text-sm font-bold uppercase">Home</span>
            <svg className="w-1.5 h-2 ml-3 fill-white rotate-[23deg]" viewBox="0 0 6 5">
              <path d="M3.48512 0.615675C4.11824 -0.00342869 5.18426 0.44514 5.18426 1.33066L5.18426 3.96688C5.18426 4.51916 4.73655 4.96688 4.18426 4.96688L1.48833 4.96688C0.592017 4.96688 0.148337 3.87855 0.789184 3.2519L3.48512 0.615675Z" />
            </svg>
          </div>
          
          <div className="flex items-center text-gray-700 text-sm font-bold uppercase">
            <span>Pages</span>
            <svg className="w-1.5 h-2 ml-2 fill-gray-700 rotate-[23deg]" viewBox="0 0 6 5">
              <path d="M3.48512 0.615836C4.11825 -0.00326741 5.18427 0.445301 5.18427 1.33082L5.18427 3.96704C5.18427 4.51932 4.73655 4.96704 4.18427 4.96704L1.48834 4.96704C0.592022 4.96704 0.148343 3.87871 0.789189 3.25206L3.48512 0.615836Z" />
            </svg>
          </div>
          
          <div className="flex items-center text-gray-700 text-sm font-bold uppercase">
            <span>Services</span>
            <svg className="w-1.5 h-2 ml-2 fill-gray-700 rotate-[23deg]" viewBox="0 0 6 5">
              <path d="M3.44997 0.953727C4.08309 0.334623 5.14911 0.783192 5.14911 1.66871L5.14911 4.30493C5.14911 4.85721 4.70139 5.30493 4.14911 5.30493L1.45318 5.30493C0.556866 5.30493 0.113186 4.2166 0.754033 3.58995L3.44997 0.953727Z" />
            </svg>
          </div>
          
          <span className="text-gray-700 text-sm font-bold uppercase">Shop</span>
          <span className="text-gray-700 text-sm font-bold uppercase">Blog</span>
          <span className="text-gray-700 text-sm font-bold uppercase">Contacts</span>
        </nav>
        
        {/* Search Icon */}
        <Search className="w-4 h-4 text-gray-700 hidden lg:block" />

        {/* Get in Touch Button */}
        <button className="border-2 border-transparent bg-gradient-to-r from-ai-teal to-ai-light-blue bg-clip-border rounded-full px-4 lg:px-8 py-2 lg:py-4 relative">
          <div className="absolute inset-[2px] bg-white rounded-full flex items-center justify-center">
            <span className="text-gray-700 font-semibold text-xs lg:text-sm">Get in Touch</span>
          </div>
        </button>
      </div>
    </header>
  );
}
