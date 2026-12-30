import type { ClassAttributes, OlHTMLAttributes } from "react";
import type BaseOrderedListProps from "./BaseOrderedListProps";
import type { FontFamily } from "../../types";

export default interface OrderedListProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLOListElement>,
    OlHTMLAttributes<HTMLOListElement>,
    BaseOrderedListProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
