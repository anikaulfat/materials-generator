import { AssetItem } from "@/types/asset";
import Image from "next/image";

interface AssetCardProps {
  asset: AssetItem;
  setIsOpen: (v: boolean) => void;
}

export default function AssetCard({ asset, setIsOpen }: AssetCardProps) {
  const handleCardClick = () => {
    setIsOpen(true);
  };

  return (
    <div
      onClick={handleCardClick}
      className="border h-full border-[#E0E0E0] rounded-[24px] p-[24px] will-change-auto  hover:border-[#9AA5B5] hover:cursor-pointer w-full bg-[#FFFFFF]"
    >
      <div className="flex flex-row justify-between">
        <h4 className="font-forma-dJRDisplay text-[#333333] text-[20px] lg:text-[24px] font-semibold">
          {asset.title}
        </h4>
        <p className="text-[14px] font-bold lg:text-[20px] text-[#666666] lg:font-medium font-forma-dJRDisplay">
          {asset.static ? "Static" : "Customizable"}
        </p>
      </div>
      <p className="font-bold lg:font-[400] font-forma-dJRDisplay leading-[20px] text-[#666666] text-[14px] lg:text-[16px] py-[10px_25px]">
        {asset.type}
      </p>
      <div className="flex flex-col gap-[32px]">
        <div className="h-[193px] lg:h-[253px] rounded-[24px] bg-[#D9D9D9] relative">
          <div className="absolute top-0 left-0 right-0 h-full">
            <Image
              alt="Asset preview"
              src={asset.default.img || "/placeholder.svg"}
              height={300}
              width={400}
              className="w-full h-full object-cover rounded-[24px]"
            />
            <div className="p-[18px] flex items-center justify-between"></div>
            <div className="p-[18px] flex items-center justify-between">
              {/* <div className="bg-white p-[10px_16px] rounded-full">
                <p className="font-sora text-[16px] leading-[1.25] text-[#707070]">
                  {asset.type}
                </p>
              </div> */}
              {
                // !asset.static && (
                //   <button onClick={() => setIsOpen(true)} className="bg-white p-[10px] rounded-full cursor-pointer">
                //     {/* <EditIcon /> */}
                //   </button>
                // )
              }
            </div>
          </div>
        </div>
        {/* <h4 className="font-sora text-[24px] font-semibold text-center">
          {asset.title}
        </h4> */}
      </div>
    </div>
  );
}
