import type { InsHTMLAttributes, ClassAttributes } from "react";
import type BaseInsertProps from "./BaseInsertProps";
import type { FontFamily } from "../../types";

export default interface InsertProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLModElement>,
    InsHTMLAttributes<HTMLModElement>,
    BaseInsertProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
