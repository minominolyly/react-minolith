import type { ColorName, FontFamily, SemanticColorName } from "../../types";
import type { DivProps } from "../../components/Div";

export default interface ZigzagProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends DivProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
  colorName?: ColorName | SemanticColorName;
  size?: "small" | "large" | `${number}rem`;
}
