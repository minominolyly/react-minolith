import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseNavBrandRightProps from "./BaseNavBrandRightProps";
import type { FontFamily } from "../../types";

export default interface NavBrandRightProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseNavBrandRightProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
