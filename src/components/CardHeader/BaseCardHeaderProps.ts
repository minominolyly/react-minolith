import type { BaseDivProps } from "../Div";
import type { FontFamily } from "../../types";

export default interface BaseCardHeaderProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseDivProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
