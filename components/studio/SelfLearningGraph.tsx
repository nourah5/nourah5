"use client";

import { motion } from "framer-motion";
import { memo } from "react";

// ⚡ Bolt Performance Optimization:
// Wrapped the component with React.memo to prevent unnecessary re-renders when the parent
// MainContent re-renders (e.g., when activeTab state changes). This avoids re-calculating
// complex framer-motion animations and SVG trees.
// Impact: Reduces CPU and GPU usage by preventing expensive animation recalcs on unassociated state updates.
export const SelfLearningGraph = memo(function SelfLearningGraph() {
  return (
    <div className="relative w-full h-32 bg-gradient-to-r from-card-bg to-card-bg/50 border border-card-border rounded-xl overflow-hidden p-4 flex flex-col justify-between">
      <div className="flex justify-between items-start z-10">
        <div>
          <h3 className="text-lg font-bold text-white">حالة التعلم الذاتي</h3>
          <p className="text-xs text-gray-400">تحسين الذكاء الاصطناعي: تحليل الاتجاهات العالمية في الوقت الفعلي</p>
        </div>
        <span className="text-secondary font-mono text-sm">٩٣٪ محسن</span>
      </div>

      {/* Abstract Graph Visualization */}
      <div className="absolute inset-0 flex items-end opacity-50">
        <svg className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="graphGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d="M0,64 C100,50 200,80 300,40 C400,10 500,60 600,30 C700,10 800,50 900,20 L900,128 L0,128 Z"
            fill="url(#graphGradient)"
            initial={{ d: "M0,128 C100,128 200,128 300,128 C400,128 500,128 600,128 C700,128 800,128 900,128 L900,128 L0,128 Z" }}
            animate={{ d: "M0,64 C100,50 200,80 300,40 C400,10 500,60 600,30 C700,10 800,50 900,20 L900,128 L0,128 Z" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
          <motion.path
            d="M0,64 C100,50 200,80 300,40 C400,10 500,60 600,30 C700,10 800,50 900,20"
            fill="none"
            stroke="#06B6D4"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
        </svg>
      </div>
    </div>
  );
});
