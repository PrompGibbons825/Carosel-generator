"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { Slide, BrandKit, CarouselProject, CanvasElement } from "@/types";

interface CarouselContextType {
  currentProject: CarouselProject | null;
  projects: CarouselProject[];
  brandKit: BrandKit;
  currentSlideIndex: number;
  
  // Project management
  createProject: (name: string) => void;
  selectProject: (projectId: string) => void;
  deleteProject: (projectId: string) => void;
  
  // Slide management
  addSlide: () => void;
  removeSlide: (slideId: string) => void;
  selectSlide: (index: number) => void;
  updateSlide: (slideId: string, updates: Partial<Slide>) => void;
  
  // Brand kit management
  updateBrandKit: (updates: Partial<BrandKit>) => void;
  
  // Canvas element management
  addElement: (element: CanvasElement) => void;
  updateElement: (elementId: string, updates: Partial<CanvasElement>) => void;
  removeElement: (elementId: string) => void;
}

const CarouselContext = createContext<CarouselContextType | undefined>(undefined);

const defaultBrandKit: BrandKit = {
  primaryColor: "#3B82F6",
  secondaryColor: "#8B5CF6",
  accentColor: "#F59E0B",
  mascots: [],
  fonts: ["Arial", "Helvetica", "Times New Roman"],
  logos: [],
};

const createDefaultSlide = (): Slide => ({
  id: `slide-${Date.now()}-${Math.random()}`,
  backgroundColor: "#FFFFFF",
  elements: [],
});

export function CarouselProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useState<CarouselProject[]>([]);
  const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);
  const [brandKit, setBrandKit] = useState<BrandKit>(defaultBrandKit);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const currentProject = projects.find((p) => p.id === currentProjectId) || null;

  const createProject = useCallback((name: string) => {
    const newProject: CarouselProject = {
      id: `project-${Date.now()}-${Math.random()}`,
      name,
      slides: [createDefaultSlide()],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setProjects((prev) => [...prev, newProject]);
    setCurrentProjectId(newProject.id);
    setCurrentSlideIndex(0);
  }, []);

  const selectProject = useCallback((projectId: string) => {
    setCurrentProjectId(projectId);
    setCurrentSlideIndex(0);
  }, []);

  const deleteProject = useCallback((projectId: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
    if (currentProjectId === projectId) {
      setCurrentProjectId(null);
      setCurrentSlideIndex(0);
    }
  }, [currentProjectId]);

  const addSlide = useCallback(() => {
    if (!currentProjectId) return;
    const newSlide = createDefaultSlide();
    setProjects((prev) =>
      prev.map((p) =>
        p.id === currentProjectId
          ? { ...p, slides: [...p.slides, newSlide], updatedAt: new Date() }
          : p
      )
    );
    setCurrentSlideIndex(projects.find((p) => p.id === currentProjectId)?.slides.length || 0);
  }, [currentProjectId, projects]);

  const removeSlide = useCallback(
    (slideId: string) => {
      if (!currentProjectId) return;
      setProjects((prev) =>
        prev.map((p) => {
          if (p.id === currentProjectId) {
            const filteredSlides = p.slides.filter((s) => s.id !== slideId);
            return {
              ...p,
              slides: filteredSlides,
              updatedAt: new Date(),
            };
          }
          return p;
        })
      );
      setCurrentSlideIndex((prev) => Math.max(0, prev - 1));
    },
    [currentProjectId]
  );

  const selectSlide = useCallback((index: number) => {
    if (currentProject && index >= 0 && index < currentProject.slides.length) {
      setCurrentSlideIndex(index);
    }
  }, [currentProject]);

  const updateSlide = useCallback(
    (slideId: string, updates: Partial<Slide>) => {
      if (!currentProjectId) return;
      setProjects((prev) =>
        prev.map((p) =>
          p.id === currentProjectId
            ? {
                ...p,
                slides: p.slides.map((s) =>
                  s.id === slideId ? { ...s, ...updates } : s
                ),
                updatedAt: new Date(),
              }
            : p
        )
      );
    },
    [currentProjectId]
  );

  const updateBrandKit = useCallback((updates: Partial<BrandKit>) => {
    setBrandKit((prev) => ({ ...prev, ...updates }));
  }, []);

  const addElement = useCallback(
    (element: CanvasElement) => {
      if (!currentProjectId || !currentProject) return;
      const currentSlide = currentProject.slides[currentSlideIndex];
      if (!currentSlide) return;

      updateSlide(currentSlide.id, {
        elements: [...currentSlide.elements, element],
      });
    },
    [currentProjectId, currentProject, currentSlideIndex, updateSlide]
  );

  const updateElement = useCallback(
    (elementId: string, updates: Partial<CanvasElement>) => {
      if (!currentProjectId || !currentProject) return;
      const currentSlide = currentProject.slides[currentSlideIndex];
      if (!currentSlide) return;

      updateSlide(currentSlide.id, {
        elements: currentSlide.elements.map((el) =>
          el.id === elementId ? { ...el, ...updates } : el
        ),
      });
    },
    [currentProjectId, currentProject, currentSlideIndex, updateSlide]
  );

  const removeElement = useCallback(
    (elementId: string) => {
      if (!currentProjectId || !currentProject) return;
      const currentSlide = currentProject.slides[currentSlideIndex];
      if (!currentSlide) return;

      updateSlide(currentSlide.id, {
        elements: currentSlide.elements.filter((el) => el.id !== elementId),
      });
    },
    [currentProjectId, currentProject, currentSlideIndex, updateSlide]
  );

  return (
    <CarouselContext.Provider
      value={{
        currentProject,
        projects,
        brandKit,
        currentSlideIndex,
        createProject,
        selectProject,
        deleteProject,
        addSlide,
        removeSlide,
        selectSlide,
        updateSlide,
        updateBrandKit,
        addElement,
        updateElement,
        removeElement,
      }}
    >
      {children}
    </CarouselContext.Provider>
  );
}

export function useCarousel() {
  const context = useContext(CarouselContext);
  if (context === undefined) {
    throw new Error("useCarousel must be used within a CarouselProvider");
  }
  return context;
}
