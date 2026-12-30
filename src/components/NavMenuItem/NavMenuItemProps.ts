import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseNavMenuItemProps from "./BaseNavMenuItemProps";
import type { FontFamily } from "../../types";

export default interface NavMenuItemProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLSpanElement>,
    HTMLAttributes<HTMLSpanElement>,
    BaseNavMenuItemProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
