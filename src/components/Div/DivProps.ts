import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseDivProps from "./BaseDivProps";
import type { FontFamily } from "../../types";

export default interface DivProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseDivProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
