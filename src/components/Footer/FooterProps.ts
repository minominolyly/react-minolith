import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseFooterProps from "./BaseFooterProps";
import type { FontFamily } from "../../types";

export default interface FooterProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLElement>,
    HTMLAttributes<HTMLElement>,
    BaseFooterProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
