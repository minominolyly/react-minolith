import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseDialogueAvatarContainerProps from "./BaseDialogueAvatarContainerProps";
import type { FontFamily } from "../../types";

export default interface DialogueAvatarContainerProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseDialogueAvatarContainerProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
