"use client";

import dynamic from "next/dynamic";
import { BrandKitSidebar } from "@/components/BrandKitSidebar";
import { SlideNavigator } from "@/components/SlideNavigator";
import { ProjectDashboard } from "@/components/ProjectDashboard";

// Dynamically import CanvasEditor with SSR disabled to avoid Konva canvas module issues
const CanvasEditor = dynamic(() => import("@/components/CanvasEditor").then((mod) => ({ default: mod.CanvasEditor })), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full text-gray-500">
      <p>Loading canvas editor...</p>
    </div>
  ),
});

export default function Home() {
  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Top Bar - Project Dashboard */}
      <div className="h-16 border-b border-gray-200 bg-white">
        <ProjectDashboard />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Brand Kit */}
        <div className="w-80 border-r border-gray-200 bg-white overflow-y-auto">
          <BrandKitSidebar />
        </div>

        {/* Center - Canvas Editor */}
        <div className="flex-1 flex items-center justify-center bg-gray-100 overflow-auto p-8">
          <CanvasEditor />
        </div>
      </div>

      {/* Bottom - Slide Navigator */}
      <div className="h-32 border-t border-gray-200 bg-white">
        <SlideNavigator />
      </div>
    </div>
  );
}
