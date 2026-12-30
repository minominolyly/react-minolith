import type { ClassAttributes, TextareaHTMLAttributes } from "react";
import type BaseTextareaProps from "./BaseTextareaProps";
import type { FontFamily } from "../../types";

export default interface TextareaProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLTextAreaElement>,
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    BaseTextareaProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
