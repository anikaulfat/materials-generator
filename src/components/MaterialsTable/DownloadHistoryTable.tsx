"use client";

import MaterialsTable, { Material, TableHeader } from "./MaterialsTable";
import { useState } from "react";
import DeleteMaterial from "../modals/DeleteMaterialModal";
import ShareMaterialModal from "../modals/ShareMaterialModal";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

import PlusIcon from "../ui/icons/plus-icon";
import { Button } from "../ui/Button";

export default function DownloadHistoryTable() {
  const [isDeleteMaterialOpen, setIsDeleteMaterialOpen] = useState(false);
  const [isShareMaterialOpen, setIsShareMaterialOpen] = useState(false);

  const materials: Material[] = [
    { id: "01", name: "Material 01", type: "Poster", date: "MM/DD/YYYY" },
    { id: "02", name: "Material 02", type: "Social Media", date: "MM/DD/YYYY" },
    { id: "03", name: "Material 03", type: "Card", date: "MM/DD/YYYY" },
    { id: "04", name: "Material 04", type: "Card", date: "MM/DD/YYYY" },
    { id: "05", name: "Material 05", type: "Social Media", date: "MM/DD/YYYY" },
    { id: "06", name: "Material 06", type: "Card", date: "MM/DD/YYYY" },
    { id: "07", name: "Material 07", type: "Card", date: "MM/DD/YYYY" },
    { id: "08", name: "Material 08", type: "Poster", date: "MM/DD/YYYY" },
    { id: "10", name: "Material 10", type: "Social Media", date: "MM/DD/YYYY" },
    { id: "11", name: "Material 11", type: "Social Media", date: "MM/DD/YYYY" },
    { id: "12", name: "Material 12", type: "Social Media", date: "MM/DD/YYYY" },
    { id: "13", name: "Material 13", type: "Social Media", date: "MM/DD/YYYY" },
  ];
  const tableHeaders: TableHeader[] = [
    { title: "Template Name", key: "name" },
    { title: "Material Type", key: "type" },
    { title: "Date Created", key: "date" },
    { title: "Action", key: "action" },
  ];

  // Optionally, store the selected material for modals
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(
    null
  );
  console.log(selectedMaterial);
  return (
    <div className="mb-[40px]">
      <div className="flex flex-col md:flex-row md:items-center items-baseline justify-between mb-[28px]">
        <div>
          <h1 className="text-[32px] font-forma-dJRDisplay text-[#333333 font-medium">
            Download History
          </h1>
        </div>
        {/* Mobile: Start New Material button after heading */}
        <div className="flex w-full md:hidden my-4">
          <Button className="w-full gap-[10px] font-forma-dJRDisplay">
            <PlusIcon className="w-[24px] h-[24px]" />
            Start New Material
          </Button>
        </div>
        <Select
          className="w-full md:w-[206px] h-[50px]"
          defaultValue={{ label: "All Materials", value: "all" }}
        >
          <SelectTrigger>
            <SelectValue placeholder="All Materials" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Materials</SelectItem>
            <SelectItem value="social_media">Social Media</SelectItem>
            <SelectItem value="poster">Poster</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {/* Use MaterialsTable here */}
      <MaterialsTable
        materials={materials}
        tableHeaders={tableHeaders}
        onView={(material) => {
          console.log(material);
        }}
        onDownload={(material) => {
          console.log(material);
        }}
        onShare={(material) => {
          setSelectedMaterial(material);
          setIsShareMaterialOpen(true);
        }}
        onDelete={(material) => {
          setSelectedMaterial(material);
          setIsDeleteMaterialOpen(true);
        }}
      />
      <DeleteMaterial
        isOpen={isDeleteMaterialOpen}
        setIsOpen={setIsDeleteMaterialOpen}
        onDelete={() => setIsDeleteMaterialOpen(false)}
      />
      <ShareMaterialModal
        isOpen={isShareMaterialOpen}
        setIsOpen={setIsShareMaterialOpen}
      />
    </div>
  );
}
