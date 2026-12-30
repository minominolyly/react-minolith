import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseProgressProps from "./BaseProgressProps";
import type { FontFamily } from "../../types";

export default interface ProgressProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseProgressProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
