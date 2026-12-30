import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseNavBrandProps from "./BaseNavBrandProps";
import type { FontFamily } from "../../types";

export default interface NavBrandProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseNavBrandProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
