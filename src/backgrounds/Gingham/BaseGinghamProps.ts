import type { BaseComponentProps } from "../../models";
import type { ColorName, FontFamily, SemanticColorName } from "../../types";

export default interface BaseGinghamProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
  colorName?: ColorName | SemanticColorName;
  degree?: 0 | 15 | 30 | 45 | 60 | 75 | 90;
}
