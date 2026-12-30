import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseFigureContentProps from "./BaseFigureContentProps";
import type { FontFamily } from "../../types";

export default interface FigureCaptionProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseFigureContentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
