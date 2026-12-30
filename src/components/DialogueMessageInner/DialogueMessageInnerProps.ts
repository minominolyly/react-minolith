import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseDialogueMessageInnerProps from "./BaseDialogueMessageInnerProps";
import type { FontFamily } from "../../types";

export default interface DialogueMessageInnerProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseDialogueMessageInnerProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
