import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseHeaderProps from "./BaseHeaderProps";
import type { FontFamily } from "../../types";

export default interface HeaderProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLElement>,
    HTMLAttributes<HTMLElement>,
    BaseHeaderProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
