import type { ClassAttributes, LiHTMLAttributes } from "react";
import type BaseUnorderedListItemProps from "./BaseUnorderedListItemProps";
import type { FontFamily } from "../../types";

export default interface UnorderedListItemProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLLIElement>,
    LiHTMLAttributes<HTMLLIElement>,
    BaseUnorderedListItemProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
