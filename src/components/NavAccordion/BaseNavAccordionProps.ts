import type { BaseComponentProps } from "../../models";
import type { FontFamily } from "../../types";

export default interface BaseNavAccordionProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
  isXSmall?: boolean | undefined;
  isSmallOrLess?: boolean | undefined;
  isSmall?: boolean | undefined;
  isSmallOrMore?: boolean | undefined;
  isMediumOrLess?: boolean | undefined;
  isMedium?: boolean | undefined;
  isMediumOrMore?: boolean | undefined;
  isLargeOrLess?: boolean | undefined;
  isLarge?: boolean | undefined;
  isLargeOrMore?: boolean | undefined;
  isXLarge?: boolean | undefined;
}
