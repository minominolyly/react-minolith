import type { ClassAttributes, InputHTMLAttributes } from "react";
import type BaseInputProps from "./BaseInputProps";
import type { FontFamily } from "../../types";

export default interface InputProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLInputElement>,
    InputHTMLAttributes<HTMLInputElement>,
    BaseInputProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
