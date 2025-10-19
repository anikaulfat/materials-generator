"use client";

import { assetsData } from "@/data";
import { useMemo, useState } from "react";
import { DownloadIsAsModal } from "../modals/DownloadIsAsModal";
import AssetCard from "./AssetCard";
import { Button } from "../ui/Button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import AssetPreviewModal from "../modals/AssetPreviewModal";
import { AssetItem } from "@/types/asset";
import { useSearchParams } from "next/navigation";
import { cn, parseArrayQuery } from "@/lib/utils";

export default function SelectAssets() {
  const [isOpenModal, setIsOpenModal] = useState<AssetItem | null>(null);
  const [isOpenPreviewModal, setIsOpenPreviewModal] =
    useState<AssetItem | null>(null);

  const [selectValue, setSelectValue] = useState({
    label: "All Assets",
    value: "all",
  });

  const [selectFilter, setSelectFilter] = useState("all");

  const searchParams = useSearchParams();

  const { initFiltered, filterOptions } = useMemo(() => {
    let initFiltered = [...assetsData];

    const selections = {
      language: searchParams.get("language") ?? "all",
      material: parseArrayQuery(searchParams.get("material")),
      audience: parseArrayQuery(searchParams.get("audience")),
      topic: parseArrayQuery(searchParams.get("topic")),
    };

    if (selections.language !== "all") {
      initFiltered = initFiltered.filter((v) =>
        cts(v.lang, selections.language)
      );
    }

    if (
      selections.material.length > 0 &&
      !selections.material.includes("all")
    ) {
      initFiltered = initFiltered.filter((v) =>
        selections.material.includes(v.type)
      );
    }

    if (
      selections.audience.length > 0 &&
      !selections.audience.includes("all")
    ) {
      initFiltered = initFiltered.filter((v) =>
        selections.audience.includes(v.audience)
      );
    }

    if (selections.topic.length > 0 && !selections.topic.includes("all")) {
      initFiltered = initFiltered.filter((v) => {
        if (Array.isArray(v.topic)) {
          return v.topic.some((topic) => selections.topic.includes(topic));
        }
        return selections.topic.includes(v.topic);
      });
    }

    const filterOptions = [
      ...new Set(
        initFiltered.map((v) => v.type).filter((v) => v.toLowerCase() !== "all")
      ),
    ];

    return { initFiltered, filterOptions };
  }, [searchParams]);

  const { filteredData } = useMemo(() => {
    let filteredData = [...initFiltered];

    if (selectValue.value !== "all") {
      filteredData = filteredData.filter((v) =>
        selectValue.value === "static" ? v.static : !v.static
      );
    }

    if (selectFilter !== "all") {
      filteredData = filteredData.filter((v) => cts(v.type, selectFilter));
    }

    return { filteredData };
  }, [initFiltered, selectValue.value, selectFilter]);

  return (
    <section className="md:p-[60px_0] p-[40px_0]">
      <div className="max-w-[1295px] mx-auto p-[0_20px]">
        <div className="flex items-center justify-between">
          <h1 className="text-[32px] lg:text-[48px] lg:leading-[72px] leading-[48px] font-forma-dJRDisplay lg:font-bold font-medium text-[#333333]">
            Select Assets
          </h1>
        </div>

        <div className="flex justify-between md:flex-row flex-col md:mt-[20px] mt-[10px] gap-[14px]">
          <div className="flex flex-row flex-wrap gap-[10px] overflow-x-auto lg:overflow-x-hidden scrollbar-hide whitespace-nowrap">
            <Button
              variant={"outline"}
              onClick={() => setSelectFilter("all")}
              className={cn(
                "h-[44px] md:h-[50px] p-[10px_28px] md:p-[13px_28px] whitespace-nowrap font-medium",
                selectFilter == "all" && "bg-[#142d56] text-[#fff]"
              )}
            >
              All Assets
            </Button>
            {filterOptions.map((v, i) => (
              <Button
                key={"filter" + i}
                variant={"outline"}
                className={cn(
                  "h-[44px] md:h-[50px] p-[10px_28px] md:p-[13px_28px] whitespace-nowrap font-medium",
                  selectFilter.toLowerCase() == v.toLowerCase() &&
                    "bg-[#142d56] text-[#fff]"
                )}
                onClick={() => setSelectFilter(v.toLowerCase())}
              >
                {v}
              </Button>
            ))}
          </div>
          <Select
            className="md:w-[174px] w-full h-[50px]"
            defaultValue={selectValue}
            onValueChange={(v) => v && setSelectValue(v)}
          >
            <SelectTrigger>
              <SelectValue
                className="text-[#333333] font-medium font-forma-dJRDisplay text-[20px] leading-[24px]"
                placeholder="All Assets"
              />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Assets</SelectItem>
              <SelectItem value="static">Static</SelectItem>
              <SelectItem value="editable">Editable</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <p className="font-arial font-[400] lg:pt-[40px] pt-[24px]">
          Show {filteredData.length} Results
        </p>
        <div className="md:mt-[24px] mt-[14px]">
          <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-[24px]">
            {filteredData.map((asset) => (
              <AssetCard
                key={asset.id}
                asset={asset}
                setIsOpen={() => setIsOpenModal(asset)}
              />
            ))}
          </div>
        </div>
      </div>
      {isOpenModal && (
        <DownloadIsAsModal
          isOpen={!!isOpenModal}
          setIsOpen={() => setIsOpenModal(null)}
          setIsPreviewOpen={() => setIsOpenPreviewModal(isOpenModal)}
          asset={isOpenModal}
        />
      )}
      {isOpenPreviewModal && (
        <AssetPreviewModal
          isOpen={!!isOpenPreviewModal}
          setIsOpen={() => setIsOpenPreviewModal(null)}
          imgUrl={isOpenPreviewModal.default.img}
        />
      )}
    </section>
  );
}

function cts(str1: string, str2: string) {
  return str1.toLowerCase() === str2.toLowerCase();
}
