import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseDotProps from "./BaseDotProps";
import type { FontFamily } from "../../types";

export default interface DotProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseDotProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
