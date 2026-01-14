# Instagram Carousel Generator

A Next.js web application for creating beautiful Instagram carousels with a powerful canvas editor.

## Features

- **Project Dashboard**: Manage multiple carousel projects independently
- **Brand Kit**: Upload and manage brand colors, mascots, logos, and fonts
- **Canvas Editor**: 
  - 1080x1350 (Instagram Portrait) canvas workspace
  - Add/remove slides with independent state
  - Drag-and-drop brand assets onto canvas
  - Text editing with customizable fonts and colors
  - Export slides as PNG images
- **Slide Navigator**: Easy navigation between slides with visual previews

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Create a Project**: Click "New Project" in the top bar and give it a name
2. **Set Up Brand Kit**: 
   - Upload brand colors (Primary, Secondary, Accent)
   - Upload mascots and logos in the Assets tab
   - View available fonts in the Fonts tab
3. **Edit Slides**:
   - Add text elements using the "Add Text" button
   - Drag brand assets from the bottom area onto the canvas
   - Click text elements to edit them
   - Double-click elements to delete them
4. **Manage Slides**: Use the slide navigator at the bottom to add, remove, or switch between slides
5. **Export**: Click "Export PNG" to download the current slide as an image

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Konva.js** - Canvas rendering
- **Lucide React** - Icons
- **React Context** - State management

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout with CarouselProvider
│   ├── page.tsx         # Main page with layout structure
│   └── globals.css      # Global styles
├── components/
│   ├── BrandKitSidebar.tsx    # Brand kit management
│   ├── CanvasEditor.tsx        # Main canvas editor
│   ├── ProjectDashboard.tsx    # Project management
│   └── SlideNavigator.tsx      # Slide navigation
├── contexts/
│   └── CarouselContext.tsx     # Global state management
└── types/
    └── index.ts                # TypeScript type definitions
```

## License

MIT
