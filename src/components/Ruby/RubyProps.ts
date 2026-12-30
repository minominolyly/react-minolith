import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseRubyProps from "./BaseRubyProps";
import type { FontFamily } from "../../types";

export default interface RubyProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLElement>,
    HTMLAttributes<HTMLElement>,
    BaseRubyProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
