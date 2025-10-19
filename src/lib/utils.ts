import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function downloadImage(url: string, filename?: string) {
  const urlParts = url.split("/").pop()?.split("?")[0] || "downloaded";
  const ext = urlParts.includes(".") ? urlParts.split(".").pop() : "";

  let finalFilename = filename || urlParts;

  if (filename && ext && !filename.includes(".")) {
    finalFilename = `${filename}.${ext}`;
  }

  const link = document.createElement("a");
  link.href = url;
  link.download = finalFilename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export const parseArrayQuery = (value: string | null) =>
  value ? value.split(",").filter(Boolean) : [];
