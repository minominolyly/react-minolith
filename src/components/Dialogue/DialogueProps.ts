import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseDialogueProps from "./BaseDialogueProps";
import type { FontFamily } from "../../types";

export default interface DialogueProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseDialogueProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
