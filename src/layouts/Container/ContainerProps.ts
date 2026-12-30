import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseContainerProps from "./BaseContainerProps";
import type { FontFamily } from "../../types";

export default interface ContainerProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseContainerProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
