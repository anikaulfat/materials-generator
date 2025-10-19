"use client";
import { useState, useEffect } from "react";
import { useCanvas } from "@/hooks/useCanvas";
import { useBackground } from "@/hooks/useBackground";
import { useHeadlines } from "@/hooks/useHeadlines";
import { useLogos } from "@/hooks/useLogos";

import FileUpload from "@/components/ui/file-upload";
import { Button } from "@/components/ui/Button";
import Input from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import BackLeftIcon from "../ui/icons/back-left-icon";
import NextImage from "next/image";
import { AssetItem } from "@/types/asset";
import { useRouter } from "next/navigation";
import AssetPreviewModal from "../modals/AssetPreviewModal";
import WhatNext from "../WhatNext";
import { useCanvasExporter } from "@/hooks/useCanvasExporter";
import MaterialDownloads from "../MaterialDownloads";

type Props = {
  selectedItem: AssetItem;
};

export default function JPGImageEditor({ selectedItem }: Props) {
  const [projectName, setProjectName] = useState(selectedItem.title);

  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  // const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);

  const {
    canvasRef,
    fabricCanvasRef,
    // canvasSize,
    // originalCanvasSize,
    isCanvasReady,
    initializeCanvas,
    clearCanvas,
    // downloadImage,
    exportMultiplier,
  } = useCanvas();

  const { downloadCanvas } = useCanvasExporter(
    fabricCanvasRef,
    exportMultiplier,
    projectName
  );

  const { handleBackgroundChange, updateBackground } = useBackground(
    fabricCanvasRef,
    isCanvasReady,
    selectedItem
  );

  const {
    headlines,
    updateHeadline,

    clearHeadlines,
  } = useHeadlines(fabricCanvasRef, isCanvasReady, selectedItem);

  const {
    fileInputRef,
    uploadedLogos,
    handleLogoUpload,
    removeLogo,
    selectLogo,
    clearLogos,
  } = useLogos(fabricCanvasRef, isCanvasReady);

  const handleClearAll = (cb?: () => void) => {
    clearCanvas();
    clearHeadlines();
    clearLogos();
    setTimeout(() => {
      updateBackground();
      cb?.();
    }, 100);
  };

  // const handleSaveDraft = () => {
  //   console.log("Saving draft...");
  // };

  const handlePreview = () => {
    setIsPreviewModalOpen(true);
  };

  useEffect(() => {
    initializeCanvas(selectedItem);
  }, [initializeCanvas, selectedItem]);

  useEffect(() => {
    if (isCanvasReady) {
      updateBackground();
    }
  }, [isCanvasReady, updateBackground]);

  const router = useRouter();

  const [finalize, setFinalize] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleFinalize = () => {
    setFinalize(true);
  };

  return (
    <div className="relative">
      <div
        className={cn(
          "min-h-screen relative bg-gray-50",
          (finalize || downloadSuccess) && "hidden"
        )}
      >
        <div className="flex flex-col md:flex-row max-w-[1280px] px-[20px] mx-auto relative z-10 py-[60px]">
          <div className="md:w-[355px] h-full bg-[#fff] rounded-[14px]">
            <div className="bg-[#F3776F] p-[16px] rounded-t-[14px]">
              <p className="font-semibold text-[24px] text-[#142D56]">
                Editable Items
              </p>
            </div>
            <div className="border border-t-0 border-[#707070] rounded-b-[14px]">
              <Accordion type="multiple" className="gap-0">
                {Object.entries(selectedItem.edit).map(
                  ([key, editValue], i) => {
                    return (
                      <AccordionItem
                        key={key}
                        className={cn(
                          "p-[20px_16px]",
                          i !== 0 && "border-t border-[#707070]"
                        )}
                        value={key}
                      >
                        <AccordionTrigger className="font-semibold text-[20px] text-[#707070] capitalize hover:no-underline">
                          {key}
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="mt-[14px]">
                            {key === "color" && Array.isArray(editValue) && (
                              <div className="flex gap-[6px] flex-wrap">
                                {editValue?.map((colorItem, ind) => (
                                  <div
                                    key={ind}
                                    className="w-[50px] h-[50px] rounded-full bg-transparent cursor-pointer border-2 border-[#2C4160] hover:border-[#F3776F] transition-colors"
                                    style={{ backgroundColor: colorItem.color }}
                                    onClick={() =>
                                      handleBackgroundChange(colorItem)
                                    }
                                    title={`Color: ${colorItem.color}`}
                                  />
                                ))}
                              </div>
                            )}

                            {/* {key === "backgrounds" && Array.isArray(value) && (
                          <div className="flex gap-[6px] flex-wrap">
                            {value.map((bgItem, ind) => (
                              <div
                                key={ind}
                                className="w-[60px] h-[60px] rounded-[8px] cursor-pointer border-2 border-[#2C4160] hover:border-[#F3776F] transition-colors overflow-hidden"
                                onClick={() => handleBackgroundChange(bgItem)}
                              >
                                <img
                                  src={bgItem.img || "/placeholder.svg"}
                                  alt={bgItem.name || "Background"}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ))}
                          </div>
                        )} */}

                            {key === "headline" && Array.isArray(editValue) && (
                              <div className="space-y-3">
                                {editValue?.map((heading, index) => (
                                  <div key={index} className="space-y-2">
                                    <label className="block text-sm font-medium text-[#707070]">
                                      {heading.label || `Headline ${index + 1}`}
                                    </label>
                                    <Input
                                      value={headlines[index] || ""}
                                      onChange={(e) =>
                                        updateHeadline(e.target.value, index)
                                      }
                                      placeholder={`Enter text`}
                                      className="border-[#707070] text-[#707070] placeholder:text-[#707070]"
                                    />
                                  </div>
                                ))}
                              </div>
                            )}

                            {key === "logo" && (
                              <div className="flex flex-col gap-[16px]">
                                {uploadedLogos.length > 0 && (
                                  <div className="flex gap-[6px] flex-wrap">
                                    {uploadedLogos.map((logo) => (
                                      <div
                                        key={logo.id}
                                        className="relative w-[60px] h-[60px] rounded-[8px] bg-[#ABABAB] border-2 border-[#2C4160] hover:border-[#F3776F] transition-colors"
                                      >
                                        <NextImage
                                          src={
                                            logo.thumbnail || "/placeholder.svg"
                                          }
                                          alt={logo.name}
                                          width={60}
                                          height={60}
                                          className="w-full h-full object-cover rounded-[8px] cursor-pointer"
                                          onClick={() => selectLogo(logo.id)}
                                        />
                                        <button
                                          onClick={() => removeLogo(logo.id)}
                                          className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs hover:bg-red-600 transition-colors flex items-center justify-center leading-[1]"
                                        >
                                          ×
                                        </button>
                                      </div>
                                    ))}
                                  </div>
                                )}
                                <FileUpload
                                  onFileSelect={handleLogoUpload}
                                  fileInputRef={fileInputRef}
                                />
                              </div>
                            )}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    );
                  }
                )}
              </Accordion>
            </div>
          </div>

          <div className="pt-[24px] md:pr-[20px]"></div>

          <div className="flex-1 bg-[#FFFFFF] rounded-[16px] p-[24px]">
            <div className="flex flex-col">
              <Input
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                className="bg-white border border-[#707070] text-[#707070] placeholder:text-[#707070] text-[20px] font-normal"
                placeholder="Create a name of your material"
              />

              <div className="mt-[26px] w-full flex gap-[18px] justify-center">
                <div className="relative">
                  <canvas
                    ref={canvasRef}
                    className="border border-[#707070] rounded-lg shadow-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 max-w-[1280px] px-[20px] mx-auto relative z-10">
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between lg:py-[80px] md:py-[60px] py-[40px]">
            <Button
              variant="outline"
              onClick={() => {
                router.back();
              }}
              className="!p-0 !h-auto border-none"
            >
              <span className="mr-[10]">
                <BackLeftIcon />
              </span>
              Back
            </Button>
            <div className="flex justify-end gap-[16px]">
              <Button
                className="w-auto  bg-[#F3776F] md:h-[50px] text-[#142D56]  mb-[16px] lg:mb-0"
                onClick={handlePreview}
              >
                Preview
              </Button>
              <Button
                className="w-auto   mb-[16px] md:h-[50px] lg:mb-0"
                onClick={handleFinalize}
              >
                Finalize
              </Button>
            </div>
          </div>
        </div>

        <AssetPreviewModal
          isOpen={isPreviewModalOpen}
          setIsOpen={() => setIsPreviewModalOpen(false)}
          imgUrl={
            fabricCanvasRef.current?.toDataURL() || selectedItem.default.img
          }
        />
      </div>
      {finalize && (
        <div className="absolute w-full bg-gray-50 h-full z-40 top-0 left-0">
          <WhatNext
            imgUrl={
              fabricCanvasRef.current?.toDataURL() || selectedItem.default.img
            }
            onEdit={() => {
              setFinalize(false);
            }}
            onCreate={() => {
              handleClearAll(() => {
                setFinalize(false);
              });
            }}
            handleDownload={(t: string) => {
              downloadCanvas(t as "jpeg" | "png" | "pdf");
              setFinalize(false);
              setDownloadSuccess(true);
            }}
          />
        </div>
      )}

      {downloadSuccess && (
        <MaterialDownloads
          onDownload={(t: string) => {
            downloadCanvas(t as "jpeg" | "png" | "pdf");
          }}
        />
      )}
    </div>
  );
}
