import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseNavProps from "./BaseNavProps";
import type { FontFamily } from "../../types";

export default interface NavProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLElement>,
    HTMLAttributes<HTMLElement>,
    BaseNavProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
