"use client";
import { fabric } from "fabric";

import { jsPDF } from "jspdf";
import { RefObject } from "react";

export function useCanvasExporter(
  fabricCanvasRef: RefObject<fabric.Canvas | null>,
  exportMultiplier: number,
  filename: string
) {
  const downloadCanvas = (fileType: "jpeg" | "png" | "pdf", quality = 1) => {
    if (!fabricCanvasRef.current) {
      console.error("Canvas not initialized");
      return;
    }

    const canvas = fabricCanvasRef.current;

    switch (fileType) {
      case "jpeg":
        downloadAsJPEG(canvas, filename, quality);
        break;
      case "png":
        downloadAsPNG(canvas, filename, quality);
        break;
      case "pdf":
        downloadAsPDF(canvas, filename);
        break;
      default:
        console.error("Unsupported file type");
    }
  };

  const downloadAsJPEG = (
    canvas: fabric.Canvas,
    filename: string,
    quality: number
  ) => {
    const dataURL = canvas.toDataURL({
      format: "jpeg",
      quality: quality,
      multiplier: exportMultiplier,
      enableRetinaScaling: false,
    });
    triggerDownload(dataURL, `${filename}.jpg`);
  };

  const downloadAsPNG = (
    canvas: fabric.Canvas,
    filename: string,
    quality: number
  ) => {
    const dataURL = canvas.toDataURL({
      format: "png",
      quality: quality,
      multiplier: exportMultiplier,
      enableRetinaScaling: false,
    });
    triggerDownload(dataURL, `${filename}.png`);
  };

  const downloadAsPDF = (canvas: fabric.Canvas, filename: string) => {
    const pdf = new jsPDF({
      orientation:
        canvas.getWidth() > canvas.getHeight() ? "landscape" : "portrait",
      unit: "px",
      format: [canvas.getWidth(), canvas.getHeight()],
    });

    const imgData = canvas.toDataURL({
      format: "png",
      quality: 1,
      multiplier: exportMultiplier,
      enableRetinaScaling: false,
    });

    pdf.addImage(imgData, "PNG", 0, 0, canvas.getWidth(), canvas.getHeight());
    pdf.save(`${filename}.pdf`);
  };

  const triggerDownload = (dataURL: string, filename: string) => {
    const link = document.createElement("a");
    link.download = filename;
    link.href = dataURL;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return { downloadCanvas };
}
