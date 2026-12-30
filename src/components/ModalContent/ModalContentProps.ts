import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseModalContentProps from "./BaseModalContentProps";
import type { FontFamily } from "../../types";

export default interface ModalContentProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseModalContentProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
