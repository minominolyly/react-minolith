import type { BaseComponentProps } from "../../models";
import type { ColorName, FontFamily, Percentage, SemanticColorName } from "../../types";

export default interface BaseProgressProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
  colorName?: ColorName | SemanticColorName;
  percentage: Percentage;
}
