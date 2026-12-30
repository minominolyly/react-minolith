import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseCardHeaderProps from "./BaseCardHeaderProps";
import type { FontFamily } from "../../types";

export default interface CardFooterProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseCardHeaderProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
