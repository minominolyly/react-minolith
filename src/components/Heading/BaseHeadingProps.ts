import type { Property } from 'csstype';
import type { BaseComponentProps } from "../../models";
import type { FontFamily } from "../../types";

export default interface BaseHeadingProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  fontFamily?: Property.FontFamily;
}
