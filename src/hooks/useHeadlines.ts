"use client";

import type React from "react";

import { useRef, useState, useEffect, useCallback } from "react";
import { fabric } from "fabric";
import { AssetItem } from "@/types/asset";

export function useHeadlines(
  fabricCanvasRef: React.RefObject<fabric.Canvas | null>,
  isCanvasReady: boolean,
  selectedItem: AssetItem
) {
  const headlineTextRefs = useRef<fabric.Text[]>([]);
  const [headlines, setHeadlines] = useState<string[]>([]);

  const getAvailableHeadings = useCallback(() => {
    return selectedItem.edit.headline || [];
  }, [selectedItem.edit.headline]);

  const updateHeadline = useCallback(
    (value: string, index = 0) => {
      if (!fabricCanvasRef.current || !isCanvasReady) return;

      try {
        const newHeadlines = [...headlines];
        newHeadlines[index] = value;
        setHeadlines(newHeadlines);

        if (headlineTextRefs.current[index]) {
          headlineTextRefs.current[index].set("text", value);
          fabricCanvasRef.current.renderAll();
        } else if (value.trim()) {
          const availableHeadings = getAvailableHeadings();
          const headingConfig = availableHeadings[index] || {};

          const fontSize = headingConfig.fontSize || 24;
          const color = headingConfig.color || "#000000";
          const fontFamily = headingConfig.fontFamily || "Arial";

          const textObj = new fabric.Text(value, {
            left: 50,
            top: 50 + index * 40,
            fontFamily: fontFamily,
            fontSize: fontSize,
            fill: color,
            fontWeight: "bold",
          });

          headlineTextRefs.current[index] = textObj;
          fabricCanvasRef.current.add(textObj);
          fabricCanvasRef.current.renderAll();
        }

        if (!value.trim() && headlineTextRefs.current[index]) {
          fabricCanvasRef.current.remove(headlineTextRefs.current[index]);
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          headlineTextRefs.current[index] = null as any;
        }
      } catch (error) {
        console.error("Headline update error:", error);
      }
    },
    [headlines, getAvailableHeadings, isCanvasReady]
  );

  const clearHeadlines = useCallback(() => {
    if (fabricCanvasRef.current && isCanvasReady) {
      headlineTextRefs.current.forEach((textRef) => {
        if (textRef) {
          fabricCanvasRef.current!.remove(textRef);
        }
      });
      headlineTextRefs.current = [];
    }
    setHeadlines([]);
  }, [isCanvasReady]);

  useEffect(() => {
    clearHeadlines();
    const availableHeadings = getAvailableHeadings();
    setHeadlines(availableHeadings.map((h) => h.text || ""));
  }, [selectedItem.id, clearHeadlines, getAvailableHeadings]);

  useEffect(() => {
    if (fabricCanvasRef.current && isCanvasReady) {
      const canvas = fabricCanvasRef.current;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const handleObjectModified = (e: any) => {
        try {
          const modifiedObject = e.target;
          const index = headlineTextRefs.current.findIndex(
            (ref) => ref === modifiedObject
          );
          if (index !== -1) {
            const newHeadlines = [...headlines];
            newHeadlines[index] = modifiedObject.text || "";
            setHeadlines(newHeadlines);
          }
        } catch (error) {
          console.error("Object modification error:", error);
        }
      };

      canvas.on("object:modified", handleObjectModified);
      return () => {
        try {
          canvas.off("object:modified", handleObjectModified);
        } catch (error) {
          console.warn("Event cleanup error:", error);
        }
      };
    }
  }, [isCanvasReady, headlines]);

  return {
    headlines,
    availableHeadings: getAvailableHeadings(),
    updateHeadline,
    clearHeadlines,
  };
}
