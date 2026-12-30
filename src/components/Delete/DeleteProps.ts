import type { ClassAttributes, DelHTMLAttributes } from "react";
import type BaseDeleteProps from "./BaseDeleteProps";
import type { FontFamily } from "../../types";

export default interface DeleteProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLModElement>,
    DelHTMLAttributes<HTMLModElement>,
    BaseDeleteProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
