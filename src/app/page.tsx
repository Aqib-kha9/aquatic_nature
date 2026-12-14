import Hero from "@/components/sections/Hero";
import NewsTicker from "@/components/sections/NewsTicker";
import StatsBar from "@/components/sections/StatsBar";
import ClientsMarquee from "@/components/sections/ClientsMarquee";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import PrincipalMessage from "@/components/sections/PrincipalMessage";
import EcosystemSection from "@/components/sections/EcosystemSection";
import MeetTeachers from "@/components/sections/MeetTeachers";
import ToppersSpotlight from "@/components/sections/ToppersSpotlight";
import Testimonials from "@/components/sections/Testimonials";
import Events from "@/components/sections/Events";
import Gallery from "@/components/sections/Gallery";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";

export default function Home() {
 return (
 <div className="flex flex-col w-full min-h-screen bg-background text-foreground font-sans overflow-hidden">
 <div id="home"><Hero /></div>
 <NewsTicker />
 <StatsBar />
 <div id="about">
 <WhyChooseUs />
 <PrincipalMessage />
 </div>
 <div id="ecosystem"><EcosystemSection /></div>
 <div id="team"><MeetTeachers /></div>
 <ToppersSpotlight />
 <div id="projects"><Events /></div>
 <div id="gallery"><Gallery /></div>
 <ClientsMarquee />
 <div id="contact"><Contact /></div>
 <div id="faq"><FAQ /></div>
 <Testimonials />
 </div>
 );
}
