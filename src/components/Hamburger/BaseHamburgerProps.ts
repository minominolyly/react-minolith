import type { ReactNode } from "react";
import type { ColorName, FontFamily, SemanticColorName } from "../../types";
import type { BaseComponentProps } from "../../models";

export default interface BaseHamburgerProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
  colorName?: ColorName | SemanticColorName;
  isActive?: boolean | undefined;
  crownInner?: ReactNode | string | undefined;
  heelInner?: ReactNode | string | undefined;
}
