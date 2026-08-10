import Hero from "@/components/sections/Hero";
import StatsBar from "@/components/sections/StatsBar";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import PrincipalMessage from "@/components/sections/PrincipalMessage";
import EcosystemSection from "@/components/sections/EcosystemSection";
import MeetTeachers from "@/components/sections/MeetTeachers";
import ToppersSpotlight from "@/components/sections/ToppersSpotlight";
import Facilities from "@/components/sections/Facilities";
import VirtualTour from "@/components/sections/VirtualTour";
import Testimonials from "@/components/sections/Testimonials";
import Events from "@/components/sections/Events";
import Gallery from "@/components/sections/Gallery";
import FAQ from "@/components/sections/FAQ";
import AdmissionsCTA from "@/components/sections/AdmissionsCTA";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-background text-foreground font-sans overflow-hidden">
      <div id="home"><Hero /></div>
      <StatsBar />
      <div id="about">
        <WhyChooseUs />
        <PrincipalMessage />
      </div>
      <div id="ecosystem"><EcosystemSection /></div>
      <div id="team"><MeetTeachers /></div>
      <ToppersSpotlight />
      <Facilities />
      <VirtualTour />
      <Testimonials />
      <div id="projects"><Events /></div>
      <div id="gallery"><Gallery /></div>
      <div id="faq"><FAQ /></div>
      <div id="contact"><Contact /></div>
      <div id="career"><AdmissionsCTA /></div>
    </div>
  );
}
