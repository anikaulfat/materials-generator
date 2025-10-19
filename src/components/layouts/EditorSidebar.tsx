import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import ColorPicker from "../ui/color-picker";
import FileUpload from "../ui/file-upload";
import Input from "../ui/input";

const editableItems = [
  {
    name: "Headline",
    value: "heading",
    component: (
      <>
        <div className="mt-[14px] flex flex-col gap-[14px]">
          <Input
            className="bg-white rounded-[12px] p-[14px] text-[18px] text-black"
            value="Three Numbers,  Zero Judgement."
          />
          <Input
            className="bg-white rounded-[12px] p-[14px] text-[18px] text-black"
            value="Always here. Whenever needed."
          />
        </div>
      </>
    ),
  },
  {
    name: "Color",
    value: "color",
    component: (
      <>
        <div className="mt-[14px] flex gap-[6px]">
          <ColorPicker />
          <ColorPicker defaultColor="#707070" />
        </div>
      </>
    ),
  },
  {
    name: "Options",
    value: "options",
    component: (
      <>
        <div className="mt-[14px] flex gap-[6px]">
          <div className="w-[108px] h-[108px] rounded-[7px] bg-[#ABABAB]"></div>
          <div className="w-[108px] h-[108px] rounded-[7px] bg-[#ABABAB]"></div>
        </div>
      </>
    ),
  },
];

export default function EditorSidebar() {
  return (
    <div className="max-w-[355px] w-full h-full">
      <div className="">
        <div className="bg-[#707070] p-[16px] rounded-t-[14px]">
          <p className="font-sora font-semibold text-[24px] text-white">
            Editable Items
          </p>
        </div>
        <div className="border border-t-0 border-[#707070] rounded-b-[14px] p-[16px]">
          <Accordion type="multiple" collapsible className="gap-[24px]">
            {editableItems.map((item) => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionTrigger className="font-sora font-semibold text-[20px] text-[#707070]">
                  {item.name}
                </AccordionTrigger>
                <AccordionContent>{item.component}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-[24px] flex flex-col gap-[16px]">
            <label className="font-sora font-semibold text-[20px] text-[#707070]">
              Logo
            </label>
            <FileUpload />
          </div>
        </div>
      </div>
    </div>
  );
}
