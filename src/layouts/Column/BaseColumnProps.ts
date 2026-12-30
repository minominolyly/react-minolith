import type { BaseComponentProps } from "../../models";
import type { FontFamily } from "../../types";

export default interface BaseColumnProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
  isFull?: boolean | undefined;
  size?: number | undefined;
  sizeXSmall?: number | undefined;
  sizeSmallOrLess?: number | undefined;
  sizeSmall?: number | undefined;
  sizeSmallOrMore?: number | undefined;
  sizeMediumOrLess?: number | undefined;
  sizeMedium?: number | undefined;
  sizeMediumOrMore?: number | undefined;
  sizeLargeOrLess?: number | undefined;
  sizeLarge?: number | undefined;
  sizeLargeOrMore?: number | undefined;
  sizeXLarge?: number | undefined;
}
