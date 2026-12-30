import type { ClassAttributes, LiHTMLAttributes } from "react";
import type BaseOrderedListItemProps from "./BaseOrderedListItemProps";
import type { FontFamily } from "../../types";

export default interface OrderedListItemProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLLIElement>,
    LiHTMLAttributes<HTMLLIElement>,
    BaseOrderedListItemProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
