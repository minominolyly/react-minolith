import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseRubyTextProps from "./BaseRubyTextProps";
import type { FontFamily } from "../../types";

export default interface RubyTextProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLElement>,
    HTMLAttributes<HTMLElement>,
    BaseRubyTextProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
