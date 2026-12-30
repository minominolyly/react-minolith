import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseDialogueNameProps from "./BaseDialogueNameProps";
import type { FontFamily } from "../../types";

export default interface DialogueMessageInnerProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseDialogueNameProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
