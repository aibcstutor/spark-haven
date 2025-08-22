import { ArrowUpRight } from "lucide-react";

const plans = [
  {
    name: "Basic",
    description: "Great for private individuals",
    price: "Free",
    period: "",
    features: [
      "1 User",
      "Unlimited Projects", 
      "Download prototypes",
      "1 Gb workspace"
    ],
    popular: false,
    buttonStyle: "border"
  },
  {
    name: "Premium", 
    description: "14 days free period",
    price: "$99",
    period: "/mo",
    features: [
      "3 Users",
      "Unlimited Projects",
      "Download prototypes", 
      "100 Gb workspace"
    ],
    popular: true,
    buttonStyle: "filled"
  },
  {
    name: "Unlimited",
    description: "Great for private individuals", 
    price: "$199",
    period: "/mo",
    features: [
      "100 Users",
      "Unlimited Projects",
      "Download prototypes",
      "100 Gb workspace"
    ],
    popular: false,
    buttonStyle: "border"
  },
  {
    name: "Ultimate",
    description: "Great for private individuals",
    price: "$399", 
    period: "/mo",
    features: [
      "500 Users",
      "Unlimited Projects", 
      "Download prototypes",
      "1000 Gb workspace"
    ],
    popular: false,
    buttonStyle: "border"
  }
];

export default function PricingPlans() {
  return (
    <section className="py-20 mt-16">
      {/* Section Header */}
      <div className="text-center mb-16">
        <p className="text-gray-600 text-sm tracking-wider mb-8">[ pricing ]</p>
        <h2 className="font-sora text-[60px] leading-[70px] font-normal text-gray-900 tracking-[-3px] max-w-[1015px] mx-auto">
          Choose the plan that fits your needs
        </h2>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1866px] mx-auto">
        {plans.map((plan) => (
          <div key={plan.name} className="relative">
            {/* Popular Badge */}
            {plan.popular && (
              <>
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-white rounded-b-[25px] px-8 py-2 z-10">
                  <span className="text-gray-700 font-semibold text-sm">Popular</span>
                </div>
                {/* Corner decorations */}
                <div className="absolute -top-4 left-[74px] w-7 h-6 bg-white transform" 
                     style={{clipPath: "polygon(0 0, 100% 100%, 0 100%)"}} />
                <div className="absolute -top-4 right-[74px] w-7 h-6 bg-white transform"
                     style={{clipPath: "polygon(100% 0, 100% 100%, 0 100%)"}} />
              </>
            )}
            
            {/* Card */}
            <div className={`w-full max-w-[425px] h-[676px] rounded-[25px] border border-gray-300 p-12 relative ${
              plan.popular ? 'bg-gray-50' : 'bg-white'
            }`}>
              
              {/* Plan Header */}
              <div className="mb-8">
                <h3 className="font-sora text-[40px] leading-[24px] font-normal text-gray-900 tracking-[-1.2px] mb-6">
                  {plan.name}
                </h3>
                <p className={`text-base font-semibold tracking-[-0.48px] ${
                  plan.popular ? 'text-gray-900' : 'text-gray-600'
                }`}>
                  {plan.description}
                </p>
              </div>

              {/* Features */}
              <div className="mb-12">
                <ul className="space-y-2">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="text-gray-700 font-semibold text-base leading-[40px]">
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price */}
              <div className="mb-8">
                <div className="flex items-baseline">
                  <span className="font-sora text-[60px] leading-[60px] font-bold text-gray-900 tracking-[-1.8px]">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="font-sora text-[20px] font-bold text-gray-900 tracking-[-0.6px] ml-1">
                      {plan.period}
                    </span>
                  )}
                </div>
              </div>

              {/* CTA Button */}
              <button className={`w-[238px] h-[66px] rounded-2xl flex items-center justify-center gap-2 transition-all ${
                plan.buttonStyle === 'filled' 
                  ? 'bg-gray-900 text-white' 
                  : 'border border-gradient-btn-1 text-gray-700 hover:bg-gray-50'
              }`}>
                <span className="text-sm font-medium">Get started</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
