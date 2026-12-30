import type { BaseComponentProps } from "../../models";
import type { FontFamily } from "../../types";

export default interface BaseDescriptionListItemProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
  hasMarker?: boolean;
}
