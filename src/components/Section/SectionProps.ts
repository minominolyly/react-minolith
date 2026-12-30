import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseSectionProps from "./BaseSectionProps";
import type { FontFamily } from "../../types";

export default interface SectionProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLElement>,
    HTMLAttributes<HTMLElement>,
    BaseSectionProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
