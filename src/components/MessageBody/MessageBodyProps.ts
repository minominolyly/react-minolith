import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseMessageBodyProps from "./BaseMessageBodyProps";
import type { FontFamily } from "../../types";

export default interface MessageBodyProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseMessageBodyProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
