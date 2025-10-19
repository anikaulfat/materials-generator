"use client";

import { useEffect, useState } from "react";
import MaterialsTable, { Material, TableHeader } from "./MaterialsTable";
import DeleteMaterial from "../modals/DeleteMaterialModal";
import ShareMaterialModal from "../modals/ShareMaterialModal";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import api from "@/lib/api";
import PlusIcon from "../ui/icons/plus-icon";
import { Button } from "../ui/Button";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setMaterials, deleteMaterial } from "@/store/materialsSlice";

export default function MyMaterialsTable() {
   const dispatch = useAppDispatch();
  const materials = useAppSelector((s) => s.materials.items);
  const [filter] = useState<string>("all");
  const [query] = useState("");
  const [isDeleteMaterialOpen, setIsDeleteMaterialOpen] = useState<
    string | null
  >(null);

  useEffect(() => {
    api
      .get("/materials")
      .then(({ data }) => dispatch(setMaterials(data.materials)));
  }, [dispatch]);

  const filtered = materials.filter((m) => {
    if (filter !== "all" && m.type !== filter) return false;
    if (query && !m.title.toLowerCase().includes(query.toLowerCase()))
      return false;
    return true;
  });
console.log(filtered);
  const handleDelete = async () => {
    if (!isDeleteMaterialOpen) return;
    // await deleteMaterialApi(isDeleteMaterialOpen);
    dispatch(deleteMaterial(isDeleteMaterialOpen));
    setIsDeleteMaterialOpen(null);
  };



  const staticMaterials: Material[] = [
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

  return (
    <div className="mb-[40px]">
      <div className="flex flex-col lg:flex-row lg:items-center items-baseline justify-between mb-[28px]">
        <div>
          <h1 className="text-[32px] font-forma-dJRDisplay text-[#333333] font-medium">
            My Materials
          </h1>
        </div>
        {/* Mobile: Start New Material button after heading */}
        <div className="flex w-full lg:hidden my-4">
          <Button className="px-[28px] py-[15px] max-h-[54px] w-full text-[18px] gap-[10px] font-forma-dJRDisplay">
            <PlusIcon className="w-[24px] h-[24px]" />
            Start New Material
          </Button>
        </div>
        <Select
          className="w-full lg:w-[206px] h-[50px]"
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
      <div className="overflow-hidden rounded-[16px] border-[0.5px] border-[#E0E0E0]">
        <MaterialsTable
          materials={staticMaterials}
          tableHeaders={tableHeaders}
          onShare={() => {}}
          onDelete={() => {}}
        />
      </div>
      <DeleteMaterial
        isOpen={false}
        setIsOpen={() => {}}
        onDelete={handleDelete}
      />
      <ShareMaterialModal
        isOpen={false}
        setIsOpen={() => {}}
      />
    </div>
  );
}
