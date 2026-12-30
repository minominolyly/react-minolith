import type { ClassAttributes, HTMLAttributes } from "react";
import type { BaseDialogueContentContainerProps } from "../DialogueContentContainer";
import type { FontFamily } from "../../types";

export default interface DialogueMessageProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseDialogueContentContainerProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
