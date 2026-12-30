import type { ClassAttributes, DetailsHTMLAttributes } from "react";
import type BaseAccordionProps from "./BaseAccordionProps";
import type { FontFamily } from "../../types";

export default interface AccordionProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDetailsElement>,
    DetailsHTMLAttributes<HTMLDetailsElement>,
    BaseAccordionProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
}
