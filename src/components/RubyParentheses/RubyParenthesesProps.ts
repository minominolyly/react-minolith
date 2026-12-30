import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseRubyParenthesesProps from "./BaseRubyParenthesesProps";
import type { FontFamily } from "../../types";

export default interface RubyParenthesesProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLElement>,
    HTMLAttributes<HTMLElement>,
    BaseRubyParenthesesProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
