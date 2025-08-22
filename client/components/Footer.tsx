import { ArrowUpRight, Facebook, Twitter, Youtube, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ai-dark rounded-[25px] relative overflow-hidden">
      {/* Background Glow Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-40 left-0 w-[800px] h-[400px] bg-ai-teal/20 rounded-full blur-[200px]" />
        <div className="absolute bottom-40 right-0 w-[600px] h-[300px] bg-purple-500/20 rounded-full blur-[200px]" />
      </div>

      <div className="relative">
        {/* Main CTA Section */}
        <div className="px-8 lg:px-16 py-20 border-b border-gray-600">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-8">
            <div>
              <h2 className="font-sora text-4xl md:text-6xl lg:text-[80px] leading-tight md:leading-[80px] lg:leading-[90px] font-normal tracking-[-2.4px] gradient-text-3 max-w-[862px]">
                It's blow your mind! Meet Neural Networks
              </h2>
            </div>
            
            <button className="border border-gradient-btn-1 rounded-2xl px-6 py-4 flex items-center gap-2 text-sm font-medium text-white hover:bg-white/10 transition-colors">
              Get a Quote
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Contact Section */}
        <div className="px-8 lg:px-16 py-20 border-b border-gray-600">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Left - Contact Information */}
            <div className="w-[567px] space-y-12">
              <div>
                <p className="text-white/70 text-sm tracking-wider mb-8">[ get in touch ]</p>
                <h3 className="font-sora text-[60px] leading-[70px] font-normal text-white tracking-[-1.8px] mb-8">
                  We are always ready to help you and answer your questions
                </h3>
                <p className="text-white/80 text-base leading-[30px] max-w-[508px]">
                  Pacific hake false trevally queen parrotfish black prickleback mosshead warbonnet sweeper! Greenling sleeper.
                </p>
              </div>

              {/* Contact Details */}
              <div className="grid grid-cols-2 gap-8">
                {/* Email */}
                <div>
                  <h4 className="text-white font-bold text-lg leading-[40px] mb-4">Email</h4>
                  <p className="text-white font-semibold text-base leading-[28px]">aiero@mail.co</p>
                  <div className="w-24 h-[1px] bg-white mt-4" />
                </div>

                {/* Phone */}
                <div>
                  <h4 className="text-white font-bold text-lg leading-[40px] mb-4">Call Center</h4>
                  <p className="text-white font-semibold text-base leading-[28px]">
                    800 100 975 20 34<br />
                    + (123) 1800-234-5678
                  </p>
                </div>

                {/* Location */}
                <div>
                  <h4 className="text-white font-bold text-lg leading-[40px] mb-4">Our Location</h4>
                  <p className="text-white font-semibold text-base leading-[28px]">
                    USA, New York - 1060<br />
                    Str. First Avenue 1
                  </p>
                </div>

                {/* Social */}
                <div>
                  <h4 className="text-white font-bold text-lg leading-[40px] mb-4">Social network</h4>
                  <div className="flex gap-4">
                    <Facebook className="w-4 h-4 text-white" />
                    <Twitter className="w-4 h-4 text-white" />
                    <Linkedin className="w-4 h-4 text-white" />
                    <Youtube className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Contact Form */}
            <div className="flex-1">
              <div className="bg-white rounded-[25px] p-12">
                <h3 className="font-plus-jakarta text-[28px] font-bold text-gray-900 tracking-[-0.84px] mb-12">
                  Get in Touch
                </h3>

                <form className="space-y-8">
                  <div>
                    <input
                      type="text"
                      placeholder="Full name"
                      className="w-full px-6 py-4 border border-gray-300 rounded-[20px] text-sm text-gray-600 placeholder-gray-400 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <input
                      type="email"
                      placeholder="Email"
                      className="w-full px-6 py-4 border border-gray-300 rounded-[20px] text-sm text-gray-600 placeholder-gray-400 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <input
                      type="text"
                      placeholder="Subject"
                      className="w-full px-6 py-4 border border-gray-300 rounded-[20px] text-sm text-gray-600 placeholder-gray-400 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <textarea
                      placeholder="Message"
                      rows={6}
                      className="w-full px-6 py-4 border border-gray-300 rounded-[20px] text-sm text-gray-600 placeholder-gray-400 focus:outline-none focus:border-blue-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="border border-gradient-btn-1 rounded-2xl px-6 py-4 flex items-center gap-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Send message
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Links Section */}
        <div className="px-16 py-12 border-b border-gray-600">
          <div className="flex justify-between">
            {/* Logo */}
            <div>
              <h4 className="text-white text-[27px] font-normal">AIero</h4>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="text-white font-semibold text-xl leading-[30px] mb-6">Company</h4>
              <div className="w-12 h-[1px] bg-white mb-6" />
              <ul className="space-y-1 text-white text-base leading-[30px]">
                <li>/ About</li>
                <li>Expertise</li>
                <li>Sustainability</li>
                <li>News & Media</li>
                <li>Case Studies</li>
                <li>Contacts</li>
              </ul>
            </div>

            {/* Services Links */}
            <div>
              <h4 className="text-white font-semibold text-xl leading-[30px] mb-6">Services</h4>
              <ul className="space-y-1 text-white text-base leading-[30px]">
                <li>Air Freight</li>
                <li>Sea Freight</li>
                <li>Land Transport</li>
                <li>Groupage</li>
                <li>Consultancy</li>
                <li>Value Added Services</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="px-16 py-12">
          <div className="text-center mb-16">
            <div className="text-[150px] leading-[70px] font-bold tracking-[-7.5px] text-transparent stroke-2 stroke-white">
              since 2024
            </div>
          </div>

          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-4">
              <div className="w-8 h-[1px] bg-gray-400" />
              <p className="text-gray-400">©Aiero 2024. All rights reserved.</p>
            </div>
            
            <div className="flex items-center gap-4">
              <p className="text-gray-400">Terms of use Privacy Policy</p>
              <div className="w-20 h-[1px] bg-gray-400" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
