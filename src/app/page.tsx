import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import AppsSection from "@/components/AppsSection";
import DirectoriesSection from "@/components/DirectoriesSection";
import AgencySection from "@/components/AgencySection";
import MissionControlSection from "@/components/MissionControlSection";
import HiggsFieldSection from "@/components/HiggsFieldSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-dark-bg min-h-screen">
      <Navbar />
      <Hero />
      <StatsBar />
      <AppsSection />
      <DirectoriesSection />
      <AgencySection />
      <MissionControlSection />
      <HiggsFieldSection />
      <Footer />
    </main>
  );
}
