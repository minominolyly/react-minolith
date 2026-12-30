import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseFigureProps from "./BaseFigureProps";
import type { FontFamily } from "../../types";

export default interface FigureProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLElement>,
    HTMLAttributes<HTMLElement>,
    BaseFigureProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
