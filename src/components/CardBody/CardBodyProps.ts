import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseCardBodyProps from "./BaseCardBodyProps";
import type { FontFamily } from "../../types";

export default interface CardBodyProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseCardBodyProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
