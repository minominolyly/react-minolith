import type { BaseComponentProps } from "../../models";
import type { FontFamily } from "../../types";

export default interface BaseAccordionSummaryProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
