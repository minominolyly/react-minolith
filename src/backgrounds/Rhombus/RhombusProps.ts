import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseRhombusProps from "./BaseRhombusProps";
import type { FontFamily } from "../../types";

export default interface RhombusProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseRhombusProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
