import type { BaseComponentProps } from "../../models";
import type { FontFamily, ResponsiveFlexDirection, ResponsiveGutter } from "../../types";

export default interface BaseColumnsProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
  flexDirection?: ResponsiveFlexDirection;
  gutter?: ResponsiveGutter;
}
