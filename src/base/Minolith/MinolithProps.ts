import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseMinolithProps from "./BaseMinolithProps";
import type { FontFamily } from "../../types";

export default interface MinolithProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseMinolithProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
