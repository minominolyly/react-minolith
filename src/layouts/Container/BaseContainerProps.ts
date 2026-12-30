import type { BaseComponentProps } from "../../models";
import type { FontFamily, ResponsiveGutter } from "../../types";

export default interface BaseContainerProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
  isFluid?: boolean;
  gutter?: ResponsiveGutter;
}
