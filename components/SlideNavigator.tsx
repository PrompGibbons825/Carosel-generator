"use client";

import { useCarousel } from "@/contexts/CarouselContext";
import { Plus, Trash2, ChevronLeft, ChevronRight } from "lucide-react";

export function SlideNavigator() {
  const {
    currentProject,
    currentSlideIndex,
    addSlide,
    removeSlide,
    selectSlide,
  } = useCarousel();

  if (!currentProject) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        <p>Create a project to start adding slides</p>
      </div>
    );
  }

  const currentSlide = currentProject.slides[currentSlideIndex];
  const canGoPrev = currentSlideIndex > 0;
  const canGoNext = currentSlideIndex < currentProject.slides.length - 1;

  return (
    <div className="h-full flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => selectSlide(currentSlideIndex - 1)}
          disabled={!canGoPrev}
          className={`p-2 rounded-lg transition-colors ${
            canGoPrev
              ? "hover:bg-gray-100 text-gray-700"
              : "text-gray-300 cursor-not-allowed"
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          {currentProject.slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`relative cursor-pointer transition-all ${
                index === currentSlideIndex
                  ? "scale-110 z-10"
                  : "opacity-60 hover:opacity-80"
              }`}
              onClick={() => selectSlide(index)}
            >
              <div
                className="w-20 h-24 rounded-lg border-2 shadow-sm overflow-hidden"
                style={{
                  backgroundColor: slide.backgroundColor,
                  borderColor:
                    index === currentSlideIndex ? "#3B82F6" : "#E5E7EB",
                }}
              >
                {slide.elements.length > 0 && (
                  <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">
                    {slide.elements.length} elements
                  </div>
                )}
              </div>
              <div className="absolute -top-2 -right-2 w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-semibold">
                {index + 1}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => selectSlide(currentSlideIndex + 1)}
          disabled={!canGoNext}
          className={`p-2 rounded-lg transition-colors ${
            canGoNext
              ? "hover:bg-gray-100 text-gray-700"
              : "text-gray-300 cursor-not-allowed"
          }`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={addSlide}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Slide</span>
        </button>

        {currentProject.slides.length > 1 && (
          <button
            onClick={() => removeSlide(currentSlide.id)}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span>Delete Slide</span>
          </button>
        )}
      </div>
    </div>
  );
}
