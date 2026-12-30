import type { BaseComponentProps } from "../../models";
import type { ColorScheme, FontFamily } from "../../types";

export default interface BaseTabulaProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
  colorScheme?: ColorScheme;
}
