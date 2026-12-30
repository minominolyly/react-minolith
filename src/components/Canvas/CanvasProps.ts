import type { CanvasHTMLAttributes, ClassAttributes } from "react";
import type BaseCanvasProps from "./BaseCanvasProps";
import type { FontFamily } from "../../types";

export default interface CanvasProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLCanvasElement>,
    CanvasHTMLAttributes<HTMLCanvasElement>,
    BaseCanvasProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
