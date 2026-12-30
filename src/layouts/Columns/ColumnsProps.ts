import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseColumnsProps from "./BaseColumnsProps";
import type { FontFamily } from "../../types";

export default interface ColumnsProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseColumnsProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
