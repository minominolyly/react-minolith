import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseStripeProps from "./BaseStripeProps";
import type { FontFamily } from "../../types";

export default interface StripeProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseStripeProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
