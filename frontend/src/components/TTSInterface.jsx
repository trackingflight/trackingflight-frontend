import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, Square, Download, Settings2, Volume2, Gauge, Sliders } from "lucide-react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Label } from "./ui/label";
import { Slider } from "./ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { toast } from "../hooks/use-toast";

const TTSInterface = () => {
  const [text, setText] = useState("Welcome to VoiceGen! Type or paste your text here to convert it into natural-sounding speech. You can customize the voice, speed, and pitch to your preferences.");
  const [selectedVoice, setSelectedVoice] = useState("");
  const [speed, setSpeed] = useState([1]);
  const [pitch, setPitch] = useState([1]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [voices, setVoices] = useState([]);
  const [charCount, setCharCount] = useState(0);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const utteranceRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);

  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = synthRef.current.getVoices();
      setVoices(availableVoices);
      if (availableVoices.length > 0 && !selectedVoice) {
        setSelectedVoice(availableVoices[0].name);
      }
    };

    loadVoices();
    if (synthRef.current.onvoiceschanged !== undefined) {
      synthRef.current.onvoiceschanged = loadVoices;
    }

    setCharCount(text.length);
  }, []);

  useEffect(() => {
    setCharCount(text.length);
  }, [text]);

  const handlePlay = () => {
    if (isPaused) {
      synthRef.current.resume();
      setIsPaused(false);
      setIsPlaying(true);
      return;
    }

    if (!text.trim()) {
      toast({
        title: "No text to convert",
        description: "Please enter some text first.",
        variant: "destructive",
      });
      return;
    }

    synthRef.current.cancel();

    utteranceRef.current = new SpeechSynthesisUtterance(text);
    const voice = voices.find((v) => v.name === selectedVoice);
    if (voice) {
      utteranceRef.current.voice = voice;
    }
    utteranceRef.current.rate = speed[0];
    utteranceRef.current.pitch = pitch[0];

    utteranceRef.current.onstart = () => {
      setIsPlaying(true);
      setIsPaused(false);
    };

    utteranceRef.current.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };

    utteranceRef.current.onerror = () => {
      setIsPlaying(false);
      setIsPaused(false);
      toast({
        title: "Error",
        description: "Failed to generate speech. Please try again.",
        variant: "destructive",
      });
    };

    synthRef.current.speak(utteranceRef.current);
  };

  const handlePause = () => {
    synthRef.current.pause();
    setIsPaused(true);
    setIsPlaying(false);
  };

  const handleStop = () => {
    synthRef.current.cancel();
    setIsPlaying(false);
    setIsPaused(false);
  };

  const handleDownload = () => {
    toast({
      title: "Download Feature",
      description: "Audio download will be available in the full version with backend integration.",
    });
  };

  const estimatedDuration = () => {
    const wordsPerMinute = 150 * speed[0];
    const words = text.trim().split(/\s+/).length;
    const minutes = Math.floor(words / wordsPerMinute);
    const seconds = Math.round(((words / wordsPerMinute) % 1) * 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <section id="tts-interface" className="container mx-auto px-4 py-16">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Convert Your Text
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Enter your text below and customize the voice settings
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Text Input</span>
                  <span className="text-sm font-normal text-slate-500">
                    {charCount} characters · ~{estimatedDuration()} min
                  </span>
                </CardTitle>
                <CardDescription>
                  Type or paste the text you want to convert to speech
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Enter your text here..."
                  className="min-h-[300px] text-base resize-none"
                />
              </CardContent>
            </Card>

            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Volume2 className="w-5 h-5" />
                  Audio Controls
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    onClick={handlePlay}
                    disabled={isPlaying}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    size="lg"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    {isPaused ? "Resume" : "Play"}
                  </Button>
                  <Button
                    onClick={handlePause}
                    disabled={!isPlaying}
                    variant="outline"
                    size="lg"
                  >
                    <Pause className="w-5 h-5 mr-2" />
                    Pause
                  </Button>
                  <Button
                    onClick={handleStop}
                    disabled={!isPlaying && !isPaused}
                    variant="outline"
                    size="lg"
                  >
                    <Square className="w-5 h-5 mr-2" />
                    Stop
                  </Button>
                  <Button
                    onClick={handleDownload}
                    variant="outline"
                    size="lg"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Download
                  </Button>
                </div>

                {isPlaying && (
                  <div className="mt-6">
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 mb-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                      <span>Playing...</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-600 to-purple-600 animate-pulse"></div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings2 className="w-5 h-5" />
                  Voice Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Voice</Label>
                  <Select value={selectedVoice} onValueChange={setSelectedVoice}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a voice" />
                    </SelectTrigger>
                    <SelectContent>
                      {voices.map((voice) => (
                        <SelectItem key={voice.name} value={voice.name}>
                          {voice.name} ({voice.lang})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="flex items-center gap-2">
                      <Gauge className="w-4 h-4" />
                      Speed
                    </Label>
                    <span className="text-sm text-slate-500">{speed[0].toFixed(1)}x</span>
                  </div>
                  <Slider
                    value={speed}
                    onValueChange={setSpeed}
                    min={0.5}
                    max={2}
                    step={0.1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>0.5x</span>
                    <span>2.0x</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="flex items-center gap-2">
                      <Sliders className="w-4 h-4" />
                      Pitch
                    </Label>
                    <span className="text-sm text-slate-500">{pitch[0].toFixed(1)}</span>
                  </div>
                  <Slider
                    value={pitch}
                    onValueChange={setPitch}
                    min={0.5}
                    max={2}
                    step={0.1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>0.5</span>
                    <span>2.0</span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setSpeed([1]);
                    setPitch([1]);
                  }}
                >
                  Reset to Defaults
                </Button>
              </CardContent>
            </Card>

            <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
              <CardContent className="pt-6">
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5"></div>
                    <p className="text-slate-700 dark:text-slate-300">
                      <strong>Tip:</strong> Adjust speed for faster or slower speech
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-600 mt-1.5"></div>
                    <p className="text-slate-700 dark:text-slate-300">
                      <strong>Note:</strong> Different voices support different languages
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TTSInterface;