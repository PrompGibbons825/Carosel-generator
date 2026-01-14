"use client";

import { BrandKitSidebar } from "@/components/BrandKitSidebar";
import { SlideNavigator } from "@/components/SlideNavigator";
import { ProjectDashboard } from "@/components/ProjectDashboard";
import { CanvasEditorWrapper } from "@/components/CanvasEditorWrapper";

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
          <CanvasEditorWrapper />
        </div>
      </div>

      {/* Bottom - Slide Navigator */}
      <div className="h-32 border-t border-gray-200 bg-white">
        <SlideNavigator />
      </div>
    </div>
  );
}
