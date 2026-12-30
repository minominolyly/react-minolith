import type { BaseDivProps } from "../Div";
import type { FontFamily } from "../../types";

export default interface BaseCardFooterProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseDivProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
