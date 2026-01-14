"use client";

import { useCarousel } from "@/contexts/CarouselContext";
import { Stage, Layer, Rect, Text, Image as KonvaImage, Group } from "react-konva";
import { useRef, useState } from "react";
import useImage from "use-image";
import { Download, Type } from "lucide-react";
import { CanvasElement } from "@/types";

const CANVAS_WIDTH = 1080;
const CANVAS_HEIGHT = 1350;
const SCALE = 0.5; // Scale down for display

function CanvasImageElement({ element }: { element: CanvasElement }) {
  const [image] = useImage(element.imageUrl || "");
  const { updateElement, removeElement } = useCarousel();

  if (!image) return null;

  return (
    <Group
      x={element.x}
      y={element.y}
      draggable
      onDragEnd={(e) => {
        updateElement(element.id, {
          x: e.target.x(),
          y: e.target.y(),
        });
      }}
      onClick={() => {
        if (window.confirm("Delete this element?")) {
          removeElement(element.id);
        }
      }}
    >
      <KonvaImage
        image={image}
        width={element.width || 200}
        height={element.height || 200}
      />
    </Group>
  );
}

function CanvasTextElement({ 
  element, 
  onEdit 
}: { 
  element: CanvasElement;
  onEdit: (elementId: string) => void;
}) {
  const { updateElement, removeElement } = useCarousel();

  return (
    <Group
      x={element.x}
      y={element.y}
      draggable
      onDragEnd={(e) => {
        updateElement(element.id, {
          x: e.target.x(),
          y: e.target.y(),
        });
      }}
      onClick={() => onEdit(element.id)}
      onDblClick={() => {
        if (window.confirm("Delete this element?")) {
          removeElement(element.id);
        }
      }}
    >
      <Text
        text={element.content || "Click to edit"}
        fontSize={element.fontSize || 24}
        fontFamily={element.fontFamily || "Arial"}
        fill={element.color || "#000000"}
        width={300}
        align="left"
      />
    </Group>
  );
}

export function CanvasEditor() {
  const {
    currentProject,
    currentSlideIndex,
    brandKit,
    addElement,
    updateElement,
  } = useCarousel();
  const stageRef = useRef<any>(null);
  const [contentText, setContentText] = useState("");
  const [editingElementId, setEditingElementId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");

  const currentSlide = currentProject?.slides[currentSlideIndex];

  const handleExport = () => {
    if (!stageRef.current) return;

    const dataURL = stageRef.current.toDataURL({
      pixelRatio: 2,
      mimeType: "image/png",
    });

    const link = document.createElement("a");
    link.download = `carousel-slide-${currentSlideIndex + 1}.png`;
    link.href = dataURL;
    link.click();
  };

  const handleAddText = () => {
    if (!currentSlide) return;
    const newElement: CanvasElement = {
      id: `element-${Date.now()}-${Math.random()}`,
      type: "text",
      x: CANVAS_WIDTH / 2 - 150,
      y: CANVAS_HEIGHT / 2,
      content: "New Text",
      fontSize: 24,
      fontFamily: "Arial",
      color: brandKit.primaryColor,
    };
    addElement(newElement);
  };

  const handleAddImage = (imageUrl: string) => {
    if (!currentSlide) return;
    const newElement: CanvasElement = {
      id: `element-${Date.now()}-${Math.random()}`,
      type: "image",
      x: CANVAS_WIDTH / 2 - 100,
      y: CANVAS_HEIGHT / 2 - 100,
      imageUrl,
      width: 200,
      height: 200,
    };
    addElement(newElement);
  };

  const handleDropAsset = (e: React.DragEvent) => {
    e.preventDefault();
    const imageUrl = e.dataTransfer.getData("text/plain");
    if (imageUrl) {
      handleAddImage(imageUrl);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleEditElement = (elementId: string) => {
    const element = currentSlide?.elements.find((el) => el.id === elementId);
    if (element && element.type === "text") {
      setEditingElementId(elementId);
      setEditingText(element.content || "");
    }
  };

  const handleSaveEdit = () => {
    if (editingElementId) {
      updateElement(editingElementId, { content: editingText });
      setEditingElementId(null);
      setEditingText("");
    }
  };

  if (!currentProject || !currentSlide) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <p>Create a project to start editing</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Toolbar */}
      <div className="flex items-center gap-4 bg-white rounded-lg shadow-sm p-3">
        <button
          onClick={handleAddText}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <Type className="w-4 h-4" />
          <span>Add Text</span>
        </button>
        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Export PNG</span>
        </button>
      </div>

      {/* Content Input Area */}
      <div className="w-full max-w-2xl">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Example Materials / Source Text
        </label>
        <textarea
          value={contentText}
          onChange={(e) => setContentText(e.target.value)}
          placeholder="Paste your content here. You can drag text from here to the canvas."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={3}
        />
      </div>

      {/* Canvas */}
      <div
        onDrop={handleDropAsset}
        onDragOver={handleDragOver}
        className="bg-white rounded-lg shadow-lg p-4"
      >
        <Stage
          ref={stageRef}
          width={CANVAS_WIDTH * SCALE}
          height={CANVAS_HEIGHT * SCALE}
          scaleX={SCALE}
          scaleY={SCALE}
        >
          <Layer>
            {/* Background */}
            <Rect
              width={CANVAS_WIDTH}
              height={CANVAS_HEIGHT}
              fill={currentSlide.backgroundColor}
            />

            {/* Elements */}
            {currentSlide.elements.map((element) => {
              if (element.type === "text") {
                return (
                  <CanvasTextElement
                    key={element.id}
                    element={element}
                    onEdit={handleEditElement}
                  />
                );
              } else if (element.type === "image") {
                return <CanvasImageElement key={element.id} element={element} />;
              }
              return null;
            })}
          </Layer>
        </Stage>
      </div>

      {/* Brand Assets Draggable */}
      <div className="w-full max-w-2xl">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Drag Assets to Canvas</h3>
        <div className="flex gap-2 flex-wrap">
          {brandKit.mascots.map((mascot) => (
            <div
              key={mascot.id}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData("text/plain", mascot.url);
              }}
              className="cursor-move"
            >
              <img
                src={mascot.url}
                alt={mascot.name}
                className="w-16 h-16 object-cover rounded-lg border border-gray-200 hover:border-blue-500"
              />
            </div>
          ))}
          {brandKit.logos.map((logo) => (
            <div
              key={logo.id}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData("text/plain", logo.url);
              }}
              className="cursor-move"
            >
              <img
                src={logo.url}
                alt={logo.name}
                className="w-16 h-16 object-cover rounded-lg border border-gray-200 hover:border-blue-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Text Editing Modal */}
      {editingElementId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-lg font-semibold mb-4">Edit Text</h3>
            <textarea
              value={editingText}
              onChange={(e) => setEditingText(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={4}
              autoFocus
            />
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => {
                  setEditingElementId(null);
                  setEditingText("");
                }}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
