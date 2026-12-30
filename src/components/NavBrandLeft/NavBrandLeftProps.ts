import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseNavBrandLeftProps from "./BaseNavBrandLeftProps";
import type { FontFamily } from "../../types";

export default interface NavBrandLeftProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseNavBrandLeftProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
