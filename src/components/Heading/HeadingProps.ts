import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseHeadingProps from "./BaseHeadingProps";
import type { FontFamily } from "../../types";

export default interface HeadingProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLHeadingElement>,
    HTMLAttributes<HTMLHeadingElement>,
    BaseHeadingProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
