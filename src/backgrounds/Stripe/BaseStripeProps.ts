import type { BaseComponentProps } from "../../models";
import type { ColorName, Degree, FontFamily, SemanticColorName } from "../../types";

export default interface BaseStripeProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
  colorName?: ColorName | SemanticColorName;
  degree?: Degree;
}
