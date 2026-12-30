import type { BaseComponentProps } from "../../models";
import type { ColorName, FontFamily, LoaderSize, SemanticColorName } from "../../types";

export default interface BaseLoaderProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
  colorName?: ColorName | SemanticColorName;
  size?: LoaderSize;
}
