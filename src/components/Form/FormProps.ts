import type { ClassAttributes, FormHTMLAttributes } from "react";
import type BaseFormProps from "./BaseFormProps";
import type { FontFamily } from "../../types";

export default interface FormProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLFormElement>,
    FormHTMLAttributes<HTMLFormElement>,
    BaseFormProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
