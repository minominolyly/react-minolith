import type { BaseComponentProps } from "../../models";

export default interface BaseSpanProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string,
> extends BaseComponentProps<
  BaseComponentColorNameType,
  BaseComponentFontFamilyType
> {}
