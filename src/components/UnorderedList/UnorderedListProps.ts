import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseUnorderedListProps from "./BaseUnorderedListProps";
import type { FontFamily } from "../../types";

export default interface UnorderedListProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLUListElement>,
    HTMLAttributes<HTMLUListElement>,
    BaseUnorderedListProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
