import type { ClassAttributes, ImgHTMLAttributes } from "react";
import type BaseDialogueAvatarProps from "./BaseDialogueAvatarProps";
import type { FontFamily } from "../../types";

export default interface DialogueAvatarProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLImageElement>,
    ImgHTMLAttributes<HTMLImageElement>,
    BaseDialogueAvatarProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
