import type { Property } from "csstype";
import type { BaseComponentProps } from "../../models";
import type { ColorName, FontFamily, SemanticColorName } from "../../types";

export default interface BaseHeaderProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
  colorName?: ColorName | SemanticColorName;
  isSticky?: boolean | undefined;
  isFixed?: boolean | undefined;

  backdropFilter?: string;
  zIndexIsSticky?: Property.ZIndex;
  zIndexIsFixed?: Property.ZIndex;
}
