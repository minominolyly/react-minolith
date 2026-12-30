import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseCardFooterProps from "./BaseCardFooterProps";
import type { FontFamily } from "../../types";

export default interface CardFooterProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseCardFooterProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
