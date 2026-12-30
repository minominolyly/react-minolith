import type { BaseComponentProps } from "../../models";
import type { FontFamily } from "../../types";

export default interface BaseNavMenuProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
  isActive?: boolean | undefined;
}
