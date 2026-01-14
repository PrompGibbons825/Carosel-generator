export interface CanvasElement {
  id: string;
  type: "text" | "image";
  x: number;
  y: number;
  width?: number;
  height?: number;
  content?: string; // For text elements
  imageUrl?: string; // For image elements
  fontSize?: number;
  fontFamily?: string;
  color?: string;
  rotation?: number;
}

export interface Slide {
  id: string;
  backgroundColor: string;
  elements: CanvasElement[];
}

export interface BrandKit {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  mascots: Array<{
    id: string;
    name: string;
    url: string;
  }>;
  fonts: string[];
  logos: Array<{
    id: string;
    name: string;
    url: string;
  }>;
}

export interface CarouselProject {
  id: string;
  name: string;
  slides: Slide[];
  createdAt: Date;
  updatedAt: Date;
}
