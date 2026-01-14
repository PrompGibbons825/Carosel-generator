"use client";

import { useCarousel } from "@/contexts/CarouselContext";
import { Palette, Image as ImageIcon, Upload, X } from "lucide-react";
import { useRef, useState } from "react";

export function BrandKitSidebar() {
  const { brandKit, updateBrandKit } = useCarousel();
  const [activeTab, setActiveTab] = useState<"colors" | "assets" | "fonts">("colors");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleColorChange = (colorType: "primaryColor" | "secondaryColor" | "accentColor", value: string) => {
    updateBrandKit({ [colorType]: value });
  };

  const handleImageUpload = (type: "mascots" | "logos") => {
    fileInputRef.current?.click();
    const handler = (e: Event) => {
      const target = e.target as HTMLInputElement;
      if (target.files && target.files[0]) {
        const file = target.files[0];
        const url = URL.createObjectURL(file);
        const newAsset = {
          id: `asset-${Date.now()}-${Math.random()}`,
          name: file.name,
          url,
        };

        if (type === "mascots") {
          updateBrandKit({
            mascots: [...brandKit.mascots, newAsset],
          });
        } else {
          updateBrandKit({
            logos: [...brandKit.logos, newAsset],
          });
        }
      }
      target.removeEventListener("change", handler);
    };
    fileInputRef.current?.addEventListener("change", handler);
  };

  const removeAsset = (type: "mascots" | "logos", id: string) => {
    if (type === "mascots") {
      updateBrandKit({
        mascots: brandKit.mascots.filter((m) => m.id !== id),
      });
    } else {
      updateBrandKit({
        logos: brandKit.logos.filter((l) => l.id !== id),
      });
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Brand Kit</h2>
      </div>

      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab("colors")}
          className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === "colors"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <Palette className="w-4 h-4 inline mr-2" />
          Colors
        </button>
        <button
          onClick={() => setActiveTab("assets")}
          className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === "assets"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <ImageIcon className="w-4 h-4 inline mr-2" />
          Assets
        </button>
        <button
          onClick={() => setActiveTab("fonts")}
          className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === "fonts"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Fonts
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
        />

        {activeTab === "colors" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Primary Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={brandKit.primaryColor}
                  onChange={(e) => handleColorChange("primaryColor", e.target.value)}
                  className="w-12 h-12 rounded border border-gray-300 cursor-pointer"
                />
                <input
                  type="text"
                  value={brandKit.primaryColor}
                  onChange={(e) => handleColorChange("primaryColor", e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Secondary Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={brandKit.secondaryColor}
                  onChange={(e) => handleColorChange("secondaryColor", e.target.value)}
                  className="w-12 h-12 rounded border border-gray-300 cursor-pointer"
                />
                <input
                  type="text"
                  value={brandKit.secondaryColor}
                  onChange={(e) => handleColorChange("secondaryColor", e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Accent Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={brandKit.accentColor}
                  onChange={(e) => handleColorChange("accentColor", e.target.value)}
                  className="w-12 h-12 rounded border border-gray-300 cursor-pointer"
                />
                <input
                  type="text"
                  value={brandKit.accentColor}
                  onChange={(e) => handleColorChange("accentColor", e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "assets" && (
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-700">Mascots</h3>
                <button
                  onClick={() => handleImageUpload("mascots")}
                  className="flex items-center gap-1 px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  Upload
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {brandKit.mascots.map((mascot) => (
                  <div key={mascot.id} className="relative group">
                    <img
                      src={mascot.url}
                      alt={mascot.name}
                      className="w-full h-24 object-cover rounded-lg border border-gray-200"
                    />
                    <button
                      onClick={() => removeAsset("mascots", mascot.id)}
                      className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-700">Logos</h3>
                <button
                  onClick={() => handleImageUpload("logos")}
                  className="flex items-center gap-1 px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  Upload
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {brandKit.logos.map((logo) => (
                  <div key={logo.id} className="relative group">
                    <img
                      src={logo.url}
                      alt={logo.name}
                      className="w-full h-24 object-cover rounded-lg border border-gray-200"
                    />
                    <button
                      onClick={() => removeAsset("logos", logo.id)}
                      className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "fonts" && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Default fonts are available. Font selection will be available in the canvas editor.
            </p>
            <div className="space-y-2">
              {brandKit.fonts.map((font) => (
                <div
                  key={font}
                  className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  style={{ fontFamily: font }}
                >
                  {font}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
