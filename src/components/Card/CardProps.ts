import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseCardProps from "./BaseCardProps";
import type { FontFamily } from "../../types";

export default interface CardProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseCardProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
