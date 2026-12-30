import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseDialogueContentContainerProps from "./BaseDialogueContentContainerProps";
import type { FontFamily } from "../../types";

export default interface DialogueContentContainerProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseDialogueContentContainerProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
