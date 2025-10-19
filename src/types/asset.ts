export interface AssetItemColor {
  color: string;
  img: string;
}

export interface AssetItemLogo {
  url: string;
  name?: string;
}

export interface AssetItemBackground {
  img: string;
  name?: string;
}

export interface AssetItemHeading {
  label: string;
  fontSize?: number;
  fontFamily?: string;
  color?: string;
  text?: string;
}

export interface AssetItemEditConfig {
  color?: AssetItemColor[];
  logo?: AssetItemLogo[];
  background?: AssetItemBackground[];
  headline?: AssetItemHeading[];
}

export interface AssetItemCanvasSize {
  width: number;
  height: number;
}

export interface AssetItem {
  id: number;
  title: string;
  type: string;
  audience: string;
  topic: string | string[];
  lang: string;
  static: boolean;
  canvasSize: AssetItemCanvasSize;

  default: {
    color?: string;
    audio?: string;
    img: string;
  };
  edit: AssetItemEditConfig;
}
