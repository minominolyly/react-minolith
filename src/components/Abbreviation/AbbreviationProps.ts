import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseAbbreviationProps from "./BaseAbbreviationProps";
import type { FontFamily } from "../../types";

export default interface AbbreviationProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLElement>,
    HTMLAttributes<HTMLElement>,
    BaseAbbreviationProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
