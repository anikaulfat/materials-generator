"use client";

import type React from "react";

import { useCallback, useEffect, useState } from "react";
import { fabric } from "fabric";
import type {
  AssetItem,
  AssetItemColor,
  AssetItemBackground,
} from "../types/asset";

export function useBackground(
  fabricCanvasRef: React.RefObject<fabric.Canvas | null>,
  isCanvasReady: boolean,
  selectedItem: AssetItem
) {
  const [selectedBackground, setSelectedBackground] = useState<
    AssetItemColor | AssetItemBackground | null
  >(null);

  const getAvailableBackgrounds = useCallback((): (
    | AssetItemColor
    | AssetItemBackground
  )[] => {
    const backgrounds: (AssetItemColor | AssetItemBackground)[] = [];
    if (selectedItem.edit.color) {
      backgrounds.push(...selectedItem.edit.color);
    }
    if (selectedItem.edit.background) {
      backgrounds.push(...selectedItem.edit.background.filter((bg) => bg.img));
    }
    return backgrounds;
  }, [selectedItem.edit]);

  const getImageSrc = (
    background: AssetItemColor | AssetItemBackground
  ): string => {
    return "color" in background ? background.img : background.img;
  };

  const updateBackground = useCallback(() => {
    if (!fabricCanvasRef.current || !isCanvasReady) return;

    try {
      fabricCanvasRef.current.backgroundImage = undefined;
      fabricCanvasRef.current.renderAll();

      const currentBackground = selectedBackground || {
        img: selectedItem.default.img,
      };
      const imageSrc = getImageSrc(currentBackground);

      if (imageSrc) {
        fabric.Image.fromURL(
          imageSrc,
          (img) => {
            if (fabricCanvasRef.current && img) {
              img.set({
                left: 0,
                top: 0,
                scaleX:
                  (fabricCanvasRef.current.width || 800) / (img.width || 1),
                scaleY:
                  (fabricCanvasRef.current.height || 700) / (img.height || 1),
                selectable: false,
                evented: false,
              });
              fabricCanvasRef.current.backgroundImage = img;
              fabricCanvasRef.current.renderAll();
            }
          },
          { crossOrigin: "anonymous" }
        );
      }
    } catch (error) {
      console.error("Background update error:", error);
    }
  }, [selectedBackground, selectedItem.default.img, isCanvasReady]);

  const handleBackgroundChange = useCallback(
    (background: AssetItemColor | AssetItemBackground) => {
      setSelectedBackground(background);
    },
    []
  );

  useEffect(() => {
    setSelectedBackground(null);
  }, [selectedItem.id]);

  useEffect(() => {
    if (isCanvasReady) {
      updateBackground();
    }
  }, [selectedBackground, updateBackground]);

  return {
    availableBackgrounds: getAvailableBackgrounds(),
    selectedBackground,
    handleBackgroundChange,
    updateBackground,
    getImageSrc,
  };
}
