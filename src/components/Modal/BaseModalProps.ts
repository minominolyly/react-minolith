import type { BaseComponentProps } from "../../models";
import type { ColorName, FontFamily, SemanticColorName } from "../../types";

export default interface BaseModalProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
  colorName?: ColorName | SemanticColorName;
  isActive?: boolean | undefined;
}
