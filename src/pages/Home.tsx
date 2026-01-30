import { HeroScrollDemo } from "@/components/NeuralBackground";
import PartnerSlider from "../components/PartnerSlider";
import TestimonialsSlider from "@/components/TestimonialsSlider";
import ServicesSection from "@/components/ServicesSection";
import SectionChoix from "@/components/SectionChoix";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <HeroScrollDemo />
      <ServicesSection/>
      <SectionChoix/>
      <TestimonialsSlider/>
      <PartnerSlider/>
    </div>
  );
}
