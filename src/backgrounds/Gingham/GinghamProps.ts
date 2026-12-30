import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseGinghamProps from "./BaseGinghamProps";
import type { FontFamily } from "../../types";

export default interface GinghamProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseGinghamProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
