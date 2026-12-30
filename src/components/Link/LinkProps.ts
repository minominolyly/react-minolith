import type { AnchorHTMLAttributes, ClassAttributes } from "react";
import type BaseLinkProps from "./BaseLinkProps";
import type { FontFamily } from "../../types";

export default interface LinkProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLAnchorElement>,
    AnchorHTMLAttributes<HTMLAnchorElement>,
    BaseLinkProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
