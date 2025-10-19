"use client";

import type React from "react";

import { useRef, useState, useCallback } from "react";
import { fabric } from "fabric";

interface UploadedLogo {
  id: string;
  name: string;
  fabricObject: fabric.Image;
  thumbnail: string;
}

export function useLogos(
  fabricCanvasRef: React.RefObject<fabric.Canvas | null>,
  isCanvasReady: boolean
) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedLogos, setUploadedLogos] = useState<UploadedLogo[]>([]);

  const createThumbnail = useCallback((imgUrl: string): Promise<string> => {
    return new Promise((resolve) => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const img = new Image();

      img.onload = () => {
        canvas.width = 60;
        canvas.height = 60;
        ctx?.drawImage(img, 0, 0, 60, 60);
        resolve(canvas.toDataURL());
      };

      img.onerror = () => {
        resolve("/placeholder.svg?height=60&width=60&text=Logo");
      };

      img.src = imgUrl;
    });
  }, []);

  const handleLogoUpload = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file || !fabricCanvasRef.current || !isCanvasReady) return;

      try {
        const reader = new FileReader();
        reader.onload = async (e) => {
          const imgUrl = e.target?.result as string;
          fabric.Image.fromURL(imgUrl, async (img) => {
            if (!img || !fabricCanvasRef.current) return;

            const scale = 0.5;
            const logoId = `logo-${Date.now()}`;

            img.set({
              left: 100,
              top: 100,
              scaleX: scale,
              scaleY: scale,
            });

            fabricCanvasRef.current.add(img);
            fabricCanvasRef.current.renderAll();

            const thumbnail = await createThumbnail(imgUrl);
            const newLogo: UploadedLogo = {
              id: logoId,
              name: file.name,
              fabricObject: img,
              thumbnail: thumbnail,
            };

            setUploadedLogos((prev) => [...prev, newLogo]);

            if (fileInputRef.current) {
              fileInputRef.current.value = "";
            }
          });
        };
        reader.readAsDataURL(file);
      } catch (error) {
        console.error("Logo upload error:", error);
      }
    },
    [isCanvasReady, createThumbnail]
  );

  const removeLogo = useCallback(
    (logoId: string) => {
      if (!fabricCanvasRef.current || !isCanvasReady) return;

      try {
        const logoToRemove = uploadedLogos.find((logo) => logo.id === logoId);
        if (logoToRemove) {
          fabricCanvasRef.current.remove(logoToRemove.fabricObject);
          fabricCanvasRef.current.renderAll();
          setUploadedLogos((prev) => prev.filter((logo) => logo.id !== logoId));
        }
      } catch (error) {
        console.error("Logo removal error:", error);
      }
    },
    [isCanvasReady, uploadedLogos]
  );

  const selectLogo = useCallback(
    (logoId: string) => {
      if (!fabricCanvasRef.current || !isCanvasReady) return;

      try {
        const logoToSelect = uploadedLogos.find((logo) => logo.id === logoId);
        if (logoToSelect) {
          fabricCanvasRef.current.setActiveObject(logoToSelect.fabricObject);
          fabricCanvasRef.current.renderAll();
        }
      } catch (error) {
        console.error("Logo selection error:", error);
      }
    },
    [isCanvasReady, uploadedLogos]
  );

  const clearLogos = useCallback(() => {
    setUploadedLogos([]);
  }, []);

  return {
    fileInputRef,
    uploadedLogos,
    handleLogoUpload,
    removeLogo,
    selectLogo,
    clearLogos,
  };
}
