import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseCenteringProps from "./BaseCenteringProps";
import type { FontFamily } from "../../types";

export default interface CenteringProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseCenteringProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
