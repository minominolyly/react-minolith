import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseFigureCaptionProps from "./BaseFigureCaptionProps";
import type { FontFamily } from "../../types";

export default interface FigureCaptionProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLElement>,
    HTMLAttributes<HTMLElement>,
    BaseFigureCaptionProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
