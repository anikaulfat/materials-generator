import { cn } from "@/lib/utils";
import Image from "next/image";
import DownloadIcon from "../ui/icons/download-icon";
import ShareIcon from "../ui/icons/share-icon";
import DeleteIcon from "../ui/icons/delete-Icon";
import PreviewIcon from "../ui/icons/preview-icon";

export interface Material {
    id: string;
    name: string;
    type: string;
    date: string;
}

export interface TableHeader {
    title: string;
    key: string;
}

interface MaterialsTableProps {
    materials: Material[];
    tableHeaders: TableHeader[];
    onView?: (material: Material) => void;
    onDownload?: (material: Material) => void;
    onShare?: (material: Material) => void;
    onDelete?: (material: Material) => void;
}

export default function MaterialsTable({
    materials,
    tableHeaders,
    onView,
    onDownload,
    onShare,
    onDelete,
}: MaterialsTableProps) {
    return (
        <div className="overflow-hidden rounded-[16px] border-[0.5px] border-[#E0E0E0]">
            <table className="hidden sm:table w-full border-collapse border-0 sm:border-[0.5px] border-[#E0E0E0]">
                <thead>
                    <tr className="bg-[#3A64A3]">
                        {tableHeaders.map((header, index) => (
                            <th
                                key={header.key}
                                className={cn(
                                    "border-b-[0.5px] border-r-[0.5px] border-[#E0E0E0] pl-[30] py-3.5 text-left font-medium text-white font-forma-dJRDisplay",
                                    index == tableHeaders.length - 1 && "border-r-0"
                                )}
                            >
                                {header.title}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {materials.map((material, index) => (
                        <tr
                            key={material.id}
                            className={cn(
                                index % 2 === 0 ? "bg-[#FFFFFF]" : "bg-[#E1EAF7]",
                                ""
                            )}
                        >
                            <td
                                className={`border-r-[0.5px] ${index !== materials.length - 1 ? "border-b-[0.5px]" : ""} border-[#A7A7A7] pl-[30px] py-3.5`}
                            >
                                <div className="flex items-center gap-2">
                                    <div className="text-[#515151] w-[33px] h-[24px]">
                                        <Image
                                            className="w-full h-full"
                                            src="/images/assets_img.png"
                                            width={33}
                                            height={24}
                                            loading="lazy"
                                            alt={material.name}
                                        />
                                    </div>
                                    <span className="text-[#333333] font-normal font-arial text-[16px]">
                                        {material.name}
                                    </span>
                                </div>
                            </td>
                            <td
                                className={`border-r-[0.5px] ${index !== materials.length - 1 ? "border-b-[0.5px]" : ""} border-[#A7A7A7] pl-[30px] py-3.5 text-[#333333] font-normal font-arial text-[16px]`}
                            >
                                {material.type}
                            </td>
                            <td
                                className={`border-r-[0.5px] ${index !== materials.length - 1 ? "border-b-[0.5px]" : ""} border-[#A7A7A7] pl-[30px] py-3.5 text-[#333333] font-normal font-sora text-[16px]`}
                            >
                                {material.date}
                            </td>
                            <td
                                className={cn(
                                    "border-b border-[#A7A7A7]",
                                    index == materials.length - 1 && "border-b-0"
                                )}
                            >
                                <div className="flex gap-[14px] pl-[30px] py-3.5">
                                    <button
                                        title="eye"
                                        className="text-[#141B34] cursor-pointer border border-[#E0E0E0] rounded-[6px] p-[6px]"
                                        onClick={() => onView?.(material)}
                                    >
                                        <PreviewIcon className="w-[18px] h-[18px]" />
                                    </button>
                                    <button
                                        title="download"
                                        className="text-[#141B34] cursor-pointer border border-[#E0E0E0] rounded-[6px] p-[6px]"
                                        onClick={() => onDownload?.(material)}
                                    >
                                        <DownloadIcon className="w-[18px] h-[18px]" />
                                    </button>
                                    <button
                                        title="share"
                                        className="text-[#141B34] cursor-pointer border border-[#E0E0E0] rounded-[6px] p-[6px]"
                                        onClick={() => onShare?.(material)}
                                    >
                                        <ShareIcon className="w-[18px] h-[18px]" />
                                    </button>
                                    <button
                                        title="delete"
                                        className="text-[#141B34] cursor-pointer border border-[#E0E0E0] rounded-[6px] p-[6px]"
                                        onClick={() => onDelete?.(material)}
                                    >
                                        <DeleteIcon className="w-[18px] h-[18px]" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {/* Mobile grid view */}
            <div className="block sm:hidden">
                {materials.map((material, index) => (
                    <div
                        key={material.id}
                        className={`grid grid-cols-2 gap-x-3 gap-y-2 p-4 mb-2 rounded-lg ${index % 2 === 0 ? "bg-[#FFFFFF]" : "bg-[#E1EAF7]"}`}
                    >
                        <div className="flex items-center gap-2">
                            <div className="text-[#515151] w-[33px] h-[24px]">
                                <Image
                                    className="w-full h-full"
                                    src="/images/assets_img.png"
                                    width={33}
                                    height={24}
                                    loading="lazy"
                                    alt={material.name}
                                />
                            </div>
                            <span className="text-[#333333] font-normal font-arial text-[16px]">
                                {material.name}
                            </span>
                        </div>
                        <div className="flex items-center justify-end text-[#333333] font-normal font-arial text-[16px]">
                            {material.type}
                        </div>
                        <div className="flex items-center text-[#333333] font-normal font-sora lg:pt-0 pt-3 text-[16px]">
                            {material.date}
                        </div>
                        <div className="flex justify-end gap-3">
                            <button
                                title="eye"
                                className="text-[#141B34] cursor-pointer border border-[#E0E0E0] rounded-[6px] p-[6px]"
                                onClick={() => onView?.(material)}
                            >
                                <PreviewIcon className="w-[18px] h-[18px]" />
                            </button>
                            <button
                                title="download"
                                className="text-[#141B34] cursor-pointer border border-[#E0E0E0] rounded-[6px] p-[6px]"
                                onClick={() => onDownload?.(material)}
                            >
                                <DownloadIcon className="w-[18px] h-[18px]" />
                            </button>
                            <button
                                title="share"
                                className="text-[#141B34] cursor-pointer border border-[#E0E0E0] rounded-[6px] p-[6px]"
                                onClick={() => onShare?.(material)}
                            >
                                <ShareIcon className="w-[18px] h-[18px]" />
                            </button>
                            <button
                                title="delete"
                                className="text-[#141B34] cursor-pointer border border-[#E0E0E0] rounded-[6px] p-[6px]"
                                onClick={() => onDelete?.(material)}
                            >
                                <DeleteIcon className="w-[18px] h-[18px]" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}