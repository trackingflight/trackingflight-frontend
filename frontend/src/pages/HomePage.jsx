import React from "react";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import TTSInterface from "../components/TTSInterface";
import FeaturesSection from "../components/FeaturesSection";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <Header />
      <HeroSection />
      <TTSInterface />
      <FeaturesSection />
      <Footer />
    </div>
  );
};

export default HomePage;