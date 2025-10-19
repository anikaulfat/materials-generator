"use client";

import { useState } from "react";
import {
  IColor,
  ColorPicker as Picker,
  // ColorService,
  useColor,
} from "react-color-palette";
import "react-color-palette/css";

interface ColorPickerProps {
  defaultColor?: IColor | string;
}

const ColorPicker = ({ defaultColor }: ColorPickerProps) => {
   const [color, setColor] = useColor("#FFFFFF");
  // const { field } = useController(props);

  const [showPicker, setShowPicker] = useState(false);

  return (
    <div className="relative flex">
      <span
        onClick={() => setShowPicker(true)}
        style={{ backgroundColor: `${defaultColor || color.hex}` }}
        className="w-[44px] h-[44px] inline-block rounded-full cursor-pointer"
      ></span>
      {showPicker ? (
        <>
          <div
            onClick={() => setShowPicker(false)}
            className="fixed inset-0 w-full h-full z-[5]"
          ></div>
          <div className="w-[212px] z-10 absolute top-5 left-0">
            <Picker
              color={color}
              height={130}
              onChange={setColor}
              hideInput={["rgb", "hsv"]}
            />
          </div>
        </>
      ) : null}
    </div>
  );
};

export default ColorPicker;
