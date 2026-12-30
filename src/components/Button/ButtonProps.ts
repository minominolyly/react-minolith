import type { ButtonHTMLAttributes, ClassAttributes } from "react";
import type BaseButtonProps from "./BaseButtonProps";
import type { FontFamily } from "../../types";

export default interface ButtonProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLButtonElement>,
    ButtonHTMLAttributes<HTMLButtonElement>,
    BaseButtonProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
