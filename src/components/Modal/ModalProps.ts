import type { ClassAttributes, DialogHTMLAttributes } from "react";
import type BaseModalProps from "./BaseModalProps";
import type { FontFamily } from "../../types";

export default interface ModalProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDialogElement>,
    DialogHTMLAttributes<HTMLDialogElement>,
    BaseModalProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
