import React from "react";
import { Sparkles, Play } from "lucide-react";
import { Button } from "./ui/button";

const HeroSection = () => {
  const scrollToTTS = () => {
    document.getElementById("tts-interface")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="container mx-auto px-4 py-20 md:py-32">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
          <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
            AI-Powered Voice Generation
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
          Transform Text Into
          <span className="block mt-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Natural Speech
          </span>
        </h1>

        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Convert any text into lifelike speech with our advanced text-to-speech engine.
          Choose from multiple voices, languages, and customize speed and pitch.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button
            size="lg"
            onClick={scrollToTTS}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8 h-12"
          >
            <Play className="w-5 h-5 mr-2" />
            Try It Now
          </Button>
          <Button size="lg" variant="outline" className="text-lg px-8 h-12">
            Learn More
          </Button>
        </div>

        <div className="pt-8 flex items-center justify-center gap-8 text-sm text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span>100% Free</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span>No Sign Up Required</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span>Multiple Voices</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;