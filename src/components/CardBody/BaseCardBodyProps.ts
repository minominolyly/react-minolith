import type { BaseComponentProps } from "../../models";
import type { FontFamily } from "../../types";

export default interface BaseCardBodyProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
