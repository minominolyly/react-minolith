import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseBadgeProps from "./BaseBadgeProps";
import type { FontFamily } from "../../types";

export default interface BadgeProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLSpanElement>,
    HTMLAttributes<HTMLSpanElement>,
    BaseBadgeProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
