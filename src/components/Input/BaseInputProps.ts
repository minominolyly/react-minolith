import type { BaseComponentProps } from "../../models";
import type { BorderRadius, BorderWidth, ColorName, FontFamily, SemanticColorName } from "../../types";

export default interface BaseInputProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
  colorName?: ColorName | SemanticColorName;
  borderRadius?: BorderRadius;
  borderWidth?: BorderWidth;
}
