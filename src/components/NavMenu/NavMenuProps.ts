import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseNavMenuProps from "./BaseNavMenuProps";
import type { FontFamily } from "../../types";

export default interface NavMenuProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseNavMenuProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
