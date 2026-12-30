import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseNavBrandCenterProps from "./BaseNavBrandCenterProps";
import type { FontFamily } from "../../types";

export default interface NavBrandCenterProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseNavBrandCenterProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
