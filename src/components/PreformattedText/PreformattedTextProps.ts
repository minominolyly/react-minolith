import type { ClassAttributes, HTMLAttributes } from "react";
import type BasePreformattedTextProps from "./BasePreformattedTextProps";
import type { FontFamily } from "../../types";

export default interface PreformattedTextProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLPreElement>,
    HTMLAttributes<HTMLPreElement>,
    BasePreformattedTextProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
