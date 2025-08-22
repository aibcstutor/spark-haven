import { ChevronLeft, ChevronRight } from "lucide-react";

const steps = [
  {
    number: "01",
    label: "[ step ]",
    title: "Neurons and Layers",
    description: "A neural network consists of interconnected nodes called neurons. Neurons are organized into layers."
  },
  {
    number: "02", 
    label: "[ step ]",
    title: "Activation Function",
    description: "Each neuron applies an activation function to the weighted sum of its inputs and produces an output"
  },
  {
    number: "03",
    label: "[ step ]", 
    title: "Feedforward Process",
    description: "The inputs are multiplied by their respective weights, summed up, and passed through the activation function."
  },
  {
    number: "04",
    label: "[ step ]",
    title: "Payment method", 
    description: "And passed through the activation function. The inputs are multiplied by their respective weights, summed up"
  }
];

export default function HowItWorks() {
  return (
    <section className="py-20 mt-16">
      {/* Section Header */}
      <div className="mb-16">
        <p className="text-gray-600 text-sm tracking-wider mb-8">[ how it works ]</p>
        <div className="flex justify-between items-end">
          <h2 className="font-sora text-[60px] leading-[70px] font-normal text-gray-900 tracking-[-3px] max-w-[1008px]">
            Essential building blocks of artificial intelligence (AI) systems
          </h2>
          
          {/* Navigation */}
          <div className="border border-gradient-btn-1 rounded-2xl p-4 flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded">
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded">
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
        {steps.map((step, index) => (
          <div key={step.number} className="relative">
            {/* Connecting Line */}
            {index < steps.length - 1 && (
              <div className="absolute top-[40px] right-0 w-8 h-[2px] bg-gray-300 translate-x-8" />
            )}
            
            <div className="space-y-6">
              {/* Step Number */}
              <div className="text-[80px] leading-[50px] font-bold text-gray-200 stroke-2 stroke-gray-800">
                {step.number}
              </div>
              
              {/* Step Label */}
              <p className="text-gray-600 text-sm tracking-wider">
                {step.label}
              </p>
              
              {/* Step Title */}
              <h3 className="font-manrope text-xl font-semibold text-gray-900 leading-[35px] mb-4">
                {step.title}
              </h3>
              
              {/* Step Description */}
              <p className="text-gray-600 text-base leading-[30px] max-w-[421px]">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
