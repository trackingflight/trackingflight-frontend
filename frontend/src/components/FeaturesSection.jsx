import React from "react";
import { Mic2, Languages, Gauge, Download, Sparkles, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";

const FeaturesSection = () => {
  const features = [
    {
      icon: <Mic2 className="w-6 h-6" />,
      title: "Natural Voices",
      description: "Choose from a wide variety of natural-sounding voices with different accents and tones.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Languages className="w-6 h-6" />,
      title: "Multi-Language Support",
      description: "Support for multiple languages and regional accents to reach a global audience.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: <Gauge className="w-6 h-6" />,
      title: "Customizable Speed",
      description: "Adjust the speech rate from 0.5x to 2x to match your preferred listening speed.",
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Pitch Control",
      description: "Fine-tune the voice pitch to create the perfect tone for your content.",
      gradient: "from-green-500 to-teal-500",
    },
    {
      icon: <Download className="w-6 h-6" />,
      title: "Audio Export",
      description: "Download generated speech as audio files for offline use and sharing.",
      gradient: "from-indigo-500 to-purple-500",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Instant Generation",
      description: "Convert text to speech in real-time with our fast processing engine.",
      gradient: "from-yellow-500 to-orange-500",
    },
  ];

  return (
    <section id="features" className="container mx-auto px-4 py-20 md:py-32">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mb-6">
            <Sparkles className="w-4 h-4 text-slate-600 dark:text-slate-400" />
            <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
              Powerful Features
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Everything You Need for
            <span className="block mt-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Perfect Voice Generation
            </span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Our advanced text-to-speech platform offers a comprehensive set of features
            to create professional-quality audio content.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-slate-200 dark:border-slate-800 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
            >
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border border-slate-200 dark:border-slate-800">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                100%
              </div>
              <div className="text-slate-600 dark:text-slate-400">Free to Use</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                50+
              </div>
              <div className="text-slate-600 dark:text-slate-400">Voice Options</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                30+
              </div>
              <div className="text-slate-600 dark:text-slate-400">Languages</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;