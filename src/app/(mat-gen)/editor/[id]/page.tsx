import CustomizeMaterial from "@/components/CustomizeMaterial";
import { assetsData } from "@/data";
import { redirect } from "next/navigation";
import React from "react";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

async function EditorPage({ params }: Props) {
  const { id } = await params;

  const findAssets = assetsData.find((v) => String(v.id) === id);

  if (!findAssets || findAssets.static) {
    return redirect("/");
  }

  return (
    <div className="">
      <CustomizeMaterial selectedItem={findAssets} />
    </div>
  );
}

export default EditorPage;
