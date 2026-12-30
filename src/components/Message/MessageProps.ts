import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseMessageProps from "./BaseMessageProps";
import type { FontFamily } from "../../types";

export default interface MessageProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseMessageProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
