import type { ClassAttributes, DetailsHTMLAttributes } from "react";
import type BaseAccordionDetailsProps from "./BaseAccordionDetailsProps";
import type { FontFamily } from "../../types";

export default interface AccordionDetailsProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDetailsElement>,
    DetailsHTMLAttributes<HTMLDetailsElement>,
    BaseAccordionDetailsProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
}
