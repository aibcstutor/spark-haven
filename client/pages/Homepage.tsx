import Header from "../components/Header";
import Hero from "../components/Hero";
import FeatureBanners from "../components/FeatureBanners";
import Capabilities from "../components/Capabilities";
import HowItWorks from "../components/HowItWorks";
import PricingPlans from "../components/PricingPlans";
import Testimonials from "../components/Testimonials";
import Blog from "../components/Blog";
import Partners from "../components/Partners";
import Footer from "../components/Footer";

export default function Homepage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content Container */}
      <div className="max-w-[1920px] mx-auto px-4 lg:px-8">
        <Header />
        <Hero />
        <FeatureBanners />
        <Capabilities />
        <HowItWorks />
        <PricingPlans />
        <Testimonials />
        <Blog />
        <Partners />
      </div>
      <Footer />
    </div>
  );
}
