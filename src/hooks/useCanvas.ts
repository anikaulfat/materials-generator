"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { fabric } from "fabric";
import { AssetItem } from "@/types/asset";

export function useCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null);

  const isInitializedRef = useRef(false);

  const [canvasSize, setCanvasSize] = useState({ width: 800, height: 700 });

  const [originalCanvasSize, setOriginalCanvasSize] = useState({
    width: 792,
    height: 1224,
  });
  const [isCanvasReady, setIsCanvasReady] = useState(false);

  const calculateDisplaySize = useCallback(
    (originalWidth: number, originalHeight: number) => {
      const maxDisplayWidth = 800;
      const maxDisplayHeight = 700;

      if (
        originalWidth <= maxDisplayWidth &&
        originalHeight <= maxDisplayHeight
      ) {
        return { width: originalWidth, height: originalHeight };
      }

      const scaleX = maxDisplayWidth / originalWidth;
      const scaleY = maxDisplayHeight / originalHeight;
      const scale = Math.min(scaleX, scaleY);

      return {
        width: Math.round(originalWidth * scale),
        height: Math.round(originalHeight * scale),
      };
    },
    []
  );

  const disposeCanvas = useCallback(() => {
    if (fabricCanvasRef.current) {
      try {
        fabricCanvasRef.current.dispose();
      } catch (error) {
        console.warn("Canvas disposal error:", error);
      }
      fabricCanvasRef.current = null;
    }
    setIsCanvasReady(false);
    isInitializedRef.current = false;
  }, []);

  const initializeCanvas = useCallback(
    (item: AssetItem) => {
      if (!canvasRef.current || isInitializedRef.current) return;

      try {
        const originalSize = {
          width: item.canvasSize.width,
          height: item.canvasSize.height,
        };
        setOriginalCanvasSize(originalSize);

        const displaySize = calculateDisplaySize(
          originalSize.width,
          originalSize.height
        );
        setCanvasSize(displaySize);

        fabricCanvasRef.current = new fabric.Canvas(canvasRef.current, {
          width: displaySize.width,
          height: displaySize.height,
        });

        isInitializedRef.current = true;
        setIsCanvasReady(true);
      } catch (error) {
        console.error("Canvas initialization error:", error);
      }
    },
    [calculateDisplaySize]
  );

  const updateCanvasSize = useCallback(
    (item: AssetItem) => {
      if (!fabricCanvasRef.current || !isCanvasReady) return;

      try {
        const originalSize = {
          width: item.canvasSize.width,
          height: item.canvasSize.height,
        };
        setOriginalCanvasSize(originalSize);

        const displaySize = calculateDisplaySize(
          originalSize.width,
          originalSize.height
        );
        setCanvasSize(displaySize);

        fabricCanvasRef.current.setDimensions(displaySize);
        fabricCanvasRef.current.renderAll();
      } catch (error) {
        console.error("Canvas resize error:", error);
      }
    },
    [calculateDisplaySize, isCanvasReady]
  );

  const clearCanvas = useCallback(() => {
    if (!fabricCanvasRef.current || !isCanvasReady) return;

    try {
      fabricCanvasRef.current.clear();
      fabricCanvasRef.current.renderAll();
    } catch (error) {
      console.error("Canvas clear error:", error);
    }
  }, [isCanvasReady]);

  const downloadImage = useCallback(() => {
    if (!fabricCanvasRef.current || !isCanvasReady) return;

    try {
      const displayScale = canvasSize.width / originalCanvasSize.width;
      const exportMultiplier = 1 / displayScale;

      const dataURL = fabricCanvasRef.current.toDataURL({
        format: "jpeg",
        quality: 1.0,
        multiplier: exportMultiplier,
        enableRetinaScaling: false,
      });

      const link = document.createElement("a");
      link.download = `edited-image-${originalCanvasSize.width}x${originalCanvasSize.height}.jpg`;
      link.href = dataURL;
      link.click();
    } catch (error) {
      console.error("Download error:", error);
    }
  }, [canvasSize, originalCanvasSize, isCanvasReady]);

  useEffect(() => {
    return () => {
      disposeCanvas();
    };
  }, [disposeCanvas]);

  const displayScale = canvasSize.width / originalCanvasSize.width;
  const exportMultiplier = 1 / displayScale;

  return {
    canvasRef,
    fabricCanvasRef,
    canvasSize,
    originalCanvasSize,
    isCanvasReady,
    initializeCanvas,
    updateCanvasSize,
    clearCanvas,
    downloadImage,
    disposeCanvas,
    exportMultiplier,
  };
}
