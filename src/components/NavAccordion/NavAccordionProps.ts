import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseNavAccordionProps from "./BaseNavAccordionProps";
import type { FontFamily } from "../../types";

export default interface NavAccordionProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseNavAccordionProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
