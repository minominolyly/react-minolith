import type { BaseComponentProps } from "../../models";
import type { FontFamily } from "../../types";

export default interface BaseNavBrandCenterProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
