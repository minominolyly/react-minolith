import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseBreadcrumbsNavProps from "./BaseBreadcrumbsNavProps";
import type { FontFamily } from "../../types";

export default interface BreadcrumbsNavProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLElement>,
    HTMLAttributes<HTMLElement>,
    BaseBreadcrumbsNavProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
