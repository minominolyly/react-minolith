import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseParagraphProps from "./BaseParagraphProps";
import type { FontFamily } from "../../types";

export default interface ParagraphProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLParagraphElement>,
    HTMLAttributes<HTMLParagraphElement>,
    BaseParagraphProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
