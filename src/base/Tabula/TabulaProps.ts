import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseTabulaProps from "./BaseTabulaProps";
import type { FontFamily } from "../../types";

export default interface TabulaProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseTabulaProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
