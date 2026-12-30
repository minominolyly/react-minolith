import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseMessageHeaderProps from "./BaseMessageHeaderProps";
import type { FontFamily } from "../../types";

export default interface MessageHeaderProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseMessageHeaderProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
