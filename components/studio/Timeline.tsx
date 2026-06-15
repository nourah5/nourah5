"use client";

import { memo } from "react";
import { Plus, GripVertical, Image as ImageIcon, Video, Type } from "lucide-react";

// ⚡ Bolt Optimization: Hoisted static scenes array outside the component scope
// Why: Prevents recreating the array on every render.
// Impact: Reduces memory allocation and garbage collection overhead.
const SCENES = [
  { id: 1, type: "image", duration: "5s", title: "المشهد الافتتاحي", icon: ImageIcon },
  { id: 2, type: "video", duration: "8s", title: "لقطة جوية - الرياض", icon: Video },
  { id: 3, type: "text", duration: "4s", title: "نص متحرك", icon: Type },
  { id: 4, type: "image", duration: "5s", title: "شعار الشركة", icon: ImageIcon },
];

// ⚡ Bolt Optimization: Memoize the Timeline component
// Why: Prevents unnecessary re-renders when parent state changes.
// Impact: Improves rendering performance of this complex component.
export const Timeline = memo(function Timeline() {
  return (
    <div className="w-full bg-card-bg/30 border border-card-border rounded-xl p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span className="w-2 h-6 bg-secondary rounded-full"></span>
          بناء المشاهد (Scenes Builder)
        </h3>
        <div className="flex gap-4 text-xs text-gray-500 font-mono">
          <span>00:00</span>
          <span>00:15</span>
          <span>00:30</span>
          <span>00:45</span>
        </div>
      </div>

      {/* Timeline Track */}
      <div className="relative h-32 bg-black/20 rounded-lg border border-white/5 p-2 overflow-x-auto custom-scrollbar flex items-center gap-2">

        {/* Playhead Line */}
        <div className="absolute top-0 bottom-0 left-[100px] w-0.5 bg-red-500 z-10 shadow-[0_0_10px_rgba(239,68,68,0.5)] pointer-events-none">
            <div className="absolute -top-1 -left-1.5 w-3 h-3 bg-red-500 transform rotate-45"></div>
        </div>

        {SCENES.map((scene) => {
             const Icon = scene.icon;
             return (
              <div
                key={scene.id}
                className="group relative flex-shrink-0 w-40 h-24 rounded-lg border border-card-border bg-card-bg hover:border-secondary transition-all cursor-pointer overflow-hidden shadow-sm hover:shadow-md"
              >
                {/* Drag Handle */}
                <div className="absolute top-1 left-1 p-1 rounded text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity cursor-move z-20">
                  <GripVertical className="w-4 h-4" />
                </div>

                {/* Content Icon */}
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-gray-900 to-gray-800">
                    <Icon className="w-6 h-6 text-gray-600 group-hover:text-secondary transition-colors" />
                </div>

                {/* Info Bar */}
                <div className="absolute bottom-0 inset-x-0 p-1.5 bg-black/80 backdrop-blur-sm border-t border-white/5">
                  <p className="text-[10px] font-medium text-gray-200 truncate text-right">{scene.title}</p>
                  <p className="text-[9px] text-gray-500 text-right">{scene.duration}</p>
                </div>
              </div>
            );
        })}

        {/* Add New Scene */}
        <button className="flex-shrink-0 w-24 h-24 rounded-lg border-2 border-dashed border-card-border hover:border-secondary hover:bg-secondary/5 flex flex-col items-center justify-center gap-2 transition-all group">
            <div className="p-2 rounded-full bg-card-border/50 group-hover:bg-secondary/20 text-gray-400 group-hover:text-secondary transition-colors">
                <Plus className="w-5 h-5" />
            </div>
            <span className="text-[10px] text-gray-400 group-hover:text-secondary">إضافة</span>
        </button>
      </div>

      {/* Controls / Transitions Hint */}
      <div className="flex gap-2 text-xs text-gray-500">
         <span className="px-2 py-1 bg-white/5 rounded">Cinematic Fade</span>
         <span className="px-2 py-1 bg-white/5 rounded">Zoom AI</span>
         <span className="px-2 py-1 bg-white/5 rounded">Parallax</span>
      </div>
    </div>
  );
});
