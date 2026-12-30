import type { ClassAttributes, LabelHTMLAttributes } from "react";
import type BaseLabelProps from "./BaseLabelProps";
import type { FontFamily } from "../../types";

export default interface LabelProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLLabelElement>,
    LabelHTMLAttributes<HTMLLabelElement>,
    BaseLabelProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
