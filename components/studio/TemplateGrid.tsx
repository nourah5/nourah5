"use client";

import { memo } from "react";
import { Play } from "lucide-react";

// ⚡ Bolt Performance Optimization: Hoisted static TEMPLATES array outside component
// Why: Prevents unnecessary array reallocation on every render cycle.
// Impact: Minor memory savings and slightly faster execution.
const TEMPLATES = [
  {
    id: 1,
    title: "تحديث استعمار المريخ",
    subtitle: "دستمتد المريخ",
    color: "from-orange-600 to-red-900",
  },
  {
    id: 2,
    title: "الذكاء الاصطناعي في الرعاية",
    subtitle: "الصحية الوثائقي",
    color: "from-blue-600 to-cyan-900",
  },
  {
    id: 3,
    title: "مستقبل الطاقة المستدامة",
    subtitle: "دستمتد الخضراء",
    color: "from-green-600 to-emerald-900",
  },
  {
    id: 4,
    title: "أسرار أعماق المحيطات",
    subtitle: "دستمتد العمياء",
    color: "from-indigo-600 to-blue-950",
  },
];

// ⚡ Bolt Performance Optimization: Wrapped TemplateGrid in React.memo()
// Why: Prevents re-renders of the component when parent (MainContent) state changes.
export const TemplateGrid = memo(function TemplateGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
      {TEMPLATES.map((template) => (
        <div
          key={template.id}
          className="group relative aspect-video rounded-xl overflow-hidden cursor-pointer border border-transparent hover:border-primary transition-all"
        >
          {/* Background Placeholder (Gradient) */}
          <div className={`absolute inset-0 bg-gradient-to-br ${template.color} opacity-80 group-hover:opacity-100 transition-opacity`} />

          {/* Play Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform">
              <Play className="w-4 h-4 text-white fill-white" />
            </div>
          </div>

          {/* Text Content */}
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
            <h4 className="text-sm font-bold text-white leading-tight">{template.title}</h4>
            <p className="text-[10px] text-gray-300 mt-1">{template.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  );
});
