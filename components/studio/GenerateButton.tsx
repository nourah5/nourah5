"use client";

import { memo } from "react";
import { Wand2, Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

// ⚡ Bolt Performance Optimization:
// Wrapped in React.memo to prevent unnecessary re-renders when parent state changes.
// Since this component manages its own complex state (isGenerating, progress) and has internal timers,
// avoiding external re-renders helps ensure stability and prevents wasted render cycles.
export const GenerateButton = memo(function GenerateButton() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleGenerate = () => {
    if (isGenerating) return;

    setIsGenerating(true);
    setProgress(0);

    // Simulate generation steps
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsGenerating(false), 500);
          return 100;
        }
        return prev + 1; // Slow progress
      });
    }, 50);
  };

  return (
    <div className="w-full">
      <button
        onClick={handleGenerate}
        disabled={isGenerating}
        className={cn(
          "relative overflow-hidden group w-full py-5 rounded-2xl font-bold text-lg text-white shadow-xl transition-all transform active:scale-[0.99] border border-white/10",
          isGenerating
            ? "bg-gray-900 cursor-not-allowed"
            : "bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-[0_0_40px_rgba(59,130,246,0.4)]"
        )}
      >
        {/* Background Animation */}
        <div className={cn(
          "absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 transition-opacity",
          isGenerating ? "opacity-10" : "opacity-20"
        )} />

        {/* Shine Effect */}
        <div className={cn(
          "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out",
          isGenerating && "hidden"
        )} />

        <div className="relative flex items-center justify-center gap-3 z-10">
          {isGenerating ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin text-secondary" />
              <span className="text-gray-200">جاري المعالجة... {progress}%</span>
            </>
          ) : (
            <>
              <Wand2 className="w-6 h-6 animate-bounce" />
              <span>توليد الفيديو (Generate AI Video)</span>
              <Sparkles className="w-5 h-5 text-yellow-300 animate-pulse" />
            </>
          )}
        </div>

        {/* Progress Bar */}
        {isGenerating && (
          <div className="absolute bottom-0 left-0 h-1.5 bg-gray-800 w-full">
             <div
               className="h-full bg-gradient-to-r from-secondary to-accent transition-all duration-100 ease-out"
               style={{ width: `${progress}%` }}
             />
          </div>
        )}
      </button>

      {/* Steps Visualization (Small text below) */}
      {isGenerating && (
         <div className="flex justify-between mt-2 px-2 text-[10px] text-gray-500 font-mono animate-pulse">
            <span className={progress > 10 ? "text-secondary" : ""}>Analyzing</span>
            <span className={progress > 30 ? "text-secondary" : ""}>Scripting</span>
            <span className={progress > 50 ? "text-secondary" : ""}>Scenes</span>
            <span className={progress > 70 ? "text-secondary" : ""}>Voiceover</span>
            <span className={progress > 90 ? "text-secondary" : ""}>Rendering</span>
         </div>
      )}
    </div>
  );
});
