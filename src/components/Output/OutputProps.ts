import type { ClassAttributes, OutputHTMLAttributes } from "react";
import type BaseOutputProps from "./BaseOutputProps";
import type { FontFamily } from "../../types";

export default interface OutputProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLOutputElement>,
    OutputHTMLAttributes<HTMLOutputElement>,
    BaseOutputProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
