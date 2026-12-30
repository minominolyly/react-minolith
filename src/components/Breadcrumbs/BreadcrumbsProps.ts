import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseBreadcrumbsProps from "./BaseBreadcrumbsProps";
import type { FontFamily } from "../../types";

export default interface BreadcrumbsProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLUListElement>,
    HTMLAttributes<HTMLUListElement>,
    BaseBreadcrumbsProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
