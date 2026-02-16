"use client";

import { useState, memo } from "react";
import { Mic, FileAudio, MonitorPlay } from "lucide-react";

// --- Constants ---
const PROJECT_TYPES = [
  { id: "Marketing", label: "تسويق" },
  { id: "Education", label: "تعليمي" },
  { id: "Cinematic", label: "سينمائي" },
  { id: "Documentary", label: "وثائقي" },
];

const ASPECT_RATIOS = ["16:9", "9:16", "1:1"];
const DURATIONS = ["15s", "30s", "1m", "3m", "5m"];

// --- Sub-components ---

/**
 * Memoized selector for project type to prevent unnecessary re-renders.
 */
const ProjectTypeSelector = memo(function ProjectTypeSelector({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-gray-400 flex items-center gap-2">
        <MonitorPlay className="w-4 h-4" />
        نوع المشروع
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {PROJECT_TYPES.map((type) => (
          <button
            key={type.id}
            onClick={() => onSelect(type.id)}
            className={`p-2 rounded-lg text-sm transition-all border ${
              selected === type.id
                ? "border-secondary bg-secondary/10 text-secondary shadow-[0_0_10px_rgba(6,182,212,0.2)]"
                : "border-card-border text-gray-400 hover:border-gray-600"
            }`}
          >
            {type.label}
          </button>
        ))}
      </div>
    </div>
  );
});

/**
 * Memoized selector for resolution to prevent unnecessary re-renders.
 */
const ResolutionSelector = memo(function ResolutionSelector({
  selected,
  onSelect,
}: {
  selected: "4K" | "8K";
  onSelect: (res: "4K" | "8K") => void;
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-gray-400">الدقة (Resolution)</h3>
      <div className="flex bg-card-bg border border-card-border rounded-full p-1 relative">
        <div
          className={`absolute top-1 bottom-1 w-1/2 rounded-full bg-primary transition-all duration-300 ${
            selected === "4K" ? "right-1" : "right-[48%]"
          }`}
        />
        <button
          onClick={() => onSelect("4K")}
          className={`flex-1 relative z-10 text-xs font-bold py-1.5 text-center transition-colors ${
            selected === "4K" ? "text-white" : "text-gray-400"
          }`}
        >
          4K
        </button>
        <button
          onClick={() => onSelect("8K")}
          className={`flex-1 relative z-10 text-xs font-bold py-1.5 text-center transition-colors ${
            selected === "8K" ? "text-white" : "text-gray-400"
          }`}
        >
          8K
        </button>
      </div>
    </div>
  );
});

/**
 * Memoized selector for aspect ratio to prevent unnecessary re-renders.
 */
const AspectRatioSelector = memo(function AspectRatioSelector({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (ratio: string) => void;
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-gray-400">الأبعاد (Aspect Ratio)</h3>
      <div className="grid grid-cols-3 gap-2">
        {ASPECT_RATIOS.map((ratio) => (
          <button
            key={ratio}
            onClick={() => onSelect(ratio)}
            className={`py-1.5 px-2 rounded-lg text-xs font-medium border transition-all ${
              selected === ratio
                ? "border-secondary bg-secondary/10 text-secondary"
                : "border-card-border text-gray-400 hover:border-gray-600"
            }`}
          >
            {ratio}
          </button>
        ))}
      </div>
    </div>
  );
});

/**
 * Memoized selector for duration to prevent unnecessary re-renders.
 */
const DurationSelector = memo(function DurationSelector({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (dur: string) => void;
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-gray-400">المدة (Duration)</h3>
      <div className="grid grid-cols-3 gap-2">
        {DURATIONS.map((dur) => (
          <button
            key={dur}
            onClick={() => onSelect(dur)}
            className={`py-1.5 px-2 rounded-lg text-xs font-medium border transition-all ${
              selected === dur
                ? "border-accent bg-accent/10 text-accent"
                : "border-card-border text-gray-400 hover:border-gray-600"
            }`}
          >
            {dur}
          </button>
        ))}
      </div>
    </div>
  );
});

/**
 * Memoized audio settings component. Currently static/uncontrolled, but wrapped in memo to prevent re-renders when parent state changes.
 */
const AudioSettings = memo(function AudioSettings() {
  return (
    <div className="space-y-4 border-t border-card-border pt-6">
      <h3 className="text-sm font-medium text-gray-400 flex items-center gap-2">
        <Mic className="w-4 h-4" />
        إعدادات الصوت
      </h3>

      <div className="space-y-2">
        <label className="text-xs text-gray-500">ملف الصوت</label>
        <div className="flex items-center gap-2 p-2 border border-card-border rounded-lg bg-card-bg">
          <FileAudio className="w-4 h-4 text-secondary" />
          <span className="text-xs text-gray-300">اللهجة السعودية الخالصة</span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-400">
            <span>النطاق العاطفي</span>
            <span>85%</span>
          </div>
          <input
            type="range"
            className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-secondary"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-400">
            <span>نبرة</span>
            <span>موزونة</span>
          </div>
          <input
            type="range"
            className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-400">
            <span>سرعة</span>
            <span>1.0x</span>
          </div>
          <input
            type="range"
            className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-accent"
          />
        </div>
      </div>
    </div>
  );
});

export function Sidebar() {
  const [resolution, setResolution] = useState<"4K" | "8K">("4K");
  const [aspectRatio, setAspectRatio] = useState("16:9");
  const [duration, setDuration] = useState("30s");
  const [selectedType, setSelectedType] = useState("Marketing");

  return (
    <aside className="w-80 border-r border-card-border bg-card-bg/50 backdrop-blur flex flex-col h-[calc(100vh-64px)] overflow-y-auto p-4 gap-6 hidden lg:flex">
      <ProjectTypeSelector selected={selectedType} onSelect={setSelectedType} />
      <ResolutionSelector selected={resolution} onSelect={setResolution} />
      <AspectRatioSelector selected={aspectRatio} onSelect={setAspectRatio} />
      <DurationSelector selected={duration} onSelect={setDuration} />
      <AudioSettings />
    </aside>
  );
}
