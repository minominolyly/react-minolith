import type { Property } from "csstype";
import type { BaseComponentProps } from "../../models";
import type { BorderWidth, ColorName, FontFamily, FontSize, SemanticColorName } from "../../types";

export default interface BaseDialogueProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends BaseComponentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {
  colorName?: ColorName | SemanticColorName;
  avatarSize?: Property.Width;
  borderStyle?: Property.BorderStyle;
  borderWidth?: BorderWidth;
  isAvatarCircle?: boolean;
  isRight?: boolean;

  avatarTopOffset?: Property.PaddingTop;
  nameFontSize?: Property.FontSize | FontSize;
  namePaddingX?: Property.Padding;
  namePaddingY?: Property.Padding;
  messageArrowWidth?: Property.Width;
  messageArrowHeight?: Property.Height;
  messageInnerPaddingX?: Property.Padding;
  messageInnerPaddingY?: Property.Padding;
}
