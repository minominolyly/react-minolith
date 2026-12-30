import type { BlockquoteHTMLAttributes, ClassAttributes } from "react";
import type BaseBlockquoteProps from "./BaseBlockquoteProps";
import type { FontFamily } from "../../types";

export default interface BlockquoteProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLQuoteElement>,
    BlockquoteHTMLAttributes<HTMLQuoteElement>,
    BaseBlockquoteProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
