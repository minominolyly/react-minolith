import type { ReactNode } from "react";
import type { BaseComponentProps } from "../../models";
import type { FontFamily } from "../../types";

export default interface BaseRubyTextProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends Omit<BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType>, "as"> {
  rubyText?: string | ReactNode;
}
