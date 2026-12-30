import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseAccordionSummaryProps from "./BaseAccordionSummaryProps";
import type { FontFamily } from "../../types";

export default interface AccordionSummaryProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLElement>,
    HTMLAttributes<HTMLElement>,
    BaseAccordionSummaryProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
