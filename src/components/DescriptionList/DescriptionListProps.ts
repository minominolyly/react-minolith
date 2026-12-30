import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseDescriptionListProps from "./BaseDescriptionListProps";
import type { FontFamily } from "../../types";

export default interface DescriptionListProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDListElement>,
    HTMLAttributes<HTMLDListElement>,
    BaseDescriptionListProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
