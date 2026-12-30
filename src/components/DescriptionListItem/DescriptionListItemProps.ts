import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseDescriptionListItemProps from "./BaseDescriptionListItemProps";
import type { FontFamily } from "../../types";

export default interface DescriptionListItemProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseDescriptionListItemProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
