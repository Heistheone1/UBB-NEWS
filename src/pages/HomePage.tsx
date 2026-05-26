

import { Navbar } from "@/components/layout/Navbar";
import { NewsSection } from "@/components/landing/NewsSection";
import { MostReadSection } from "@/components/landing/MostReadSection";
import { SportSection } from "@/components/landing/SportSection";
import { MostWatchedSection } from "@/components/landing/MostWatchedSection";
import { AlsoInNewsSection } from "@/components/landing/AlsoInNewsSection";
import { MoreToExploreSection } from "@/components/landing/MoreToExploreSection";
import { Footer } from "@/components/layout/Footer";

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      <Navbar />
      <NewsSection />
      <MostReadSection />
      <MostWatchedSection />
      <AlsoInNewsSection />
      <MoreToExploreSection />
      <SportSection />
      <Footer />
    </div>
  );
};

