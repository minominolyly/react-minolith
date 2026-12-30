import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseHamburgerProps from "./BaseHamburgerProps";
import type { FontFamily } from "../../types";

export default interface HamburgerProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLButtonElement>,
    HTMLAttributes<HTMLButtonElement>,
    BaseHamburgerProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
