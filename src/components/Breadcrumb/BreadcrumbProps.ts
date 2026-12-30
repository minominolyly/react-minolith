import type { ClassAttributes, LiHTMLAttributes } from "react";
import type BaseBreadcrumbProps from "./BaseBreadcrumbProps";
import type { FontFamily } from "../../types";

export default interface BreadcrumbProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLLIElement>,
    LiHTMLAttributes<HTMLLIElement>,
    BaseBreadcrumbProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
