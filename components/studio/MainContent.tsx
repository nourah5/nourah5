"use client";

import { useState } from "react";
import { Search, Type, Image as ImageIcon, Link as LinkIcon, Film } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SelfLearningGraph } from "./SelfLearningGraph";
import { TemplateGrid } from "./TemplateGrid";
import { Timeline } from "./Timeline";
import { GenerateButton } from "./GenerateButton";

// ⚡ Bolt Performance Optimization:
// Hoisted the static TABS array outside the MainContent component.
// This prevents reallocation of the array on every render, reducing garbage collection
// overhead and making component renders slightly faster, especially during rapid state updates.
const TABS = [
  { id: "search", label: "بحث تلقائي", icon: Search },
  { id: "text", label: "نص", icon: Type },
  { id: "image", label: "صور", icon: ImageIcon },
  { id: "url", label: "رابط موقع", icon: LinkIcon },
  { id: "footage", label: "لقطات", icon: Film },
];

export function MainContent() {
  const [activeTab, setActiveTab] = useState("search");

  return (
    <main className="flex-1 p-6 overflow-y-auto">
      {/* Header / Tabs */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-6 text-white text-center md:text-right">البحث العالمي وإنشاء</h1>

        {/* Search Input Area */}
        <div className="relative max-w-3xl mx-auto mb-8">
          <div className="absolute inset-y-0 left-4 flex items-center pl-3 pointer-events-none">
             {/* Left icon optional */}
          </div>
          <div className="relative">
             <div className="absolute top-1/2 -translate-y-1/2 right-4 w-10 h-10 bg-secondary rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)] z-10">
                <Search className="w-5 h-5 text-white" />
             </div>
             <input
               type="text"
               className="block w-full p-6 pr-16 text-right text-white bg-card-bg/80 border border-card-border rounded-2xl focus:ring-2 focus:ring-secondary focus:border-transparent placeholder-gray-500 backdrop-blur-sm"
               placeholder="تصفح الويب لـ context الفيديو: أحدث اتجاهات استكشاف الفضاء"
             />
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center gap-4 border-b border-card-border pb-4 mb-6 overflow-x-auto">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-secondary/10 text-secondary border border-secondary"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Content based on Tab (Mocked for now mostly showing Graph + Grid as default dashboard view) */}
      <div className="space-y-8">

        {/* Scenes Builder / Timeline */}
        <Timeline />

        {/* Action Button */}
        <div className="max-w-2xl mx-auto">
           <GenerateButton />
        </div>

        {/* AI Analysis Graph */}
        <SelfLearningGraph />

        {/* Templates */}
        <div>
           <div className="flex justify-between items-center mb-4">
             <h2 className="text-xl font-bold text-white">قوالب مقترحة</h2>
             <Button variant="ghost" className="text-secondary hover:text-secondary/80">عرض الكل</Button>
           </div>
           <TemplateGrid />
        </div>
      </div>
    </main>
  );
}
