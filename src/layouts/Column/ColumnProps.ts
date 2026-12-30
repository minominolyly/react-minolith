import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseColumnProps from "./BaseColumnProps";
import type { FontFamily } from "../../types";

export default interface ColumnProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseColumnProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
