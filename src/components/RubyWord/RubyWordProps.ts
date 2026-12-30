import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseRubyWordProps from "./BaseRubyWordProps";
import type { FontFamily } from "../../types";

export default interface RubyWordProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLElement>,
    HTMLAttributes<HTMLElement>,
    BaseRubyWordProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
