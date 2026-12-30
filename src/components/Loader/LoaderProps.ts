import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseLoaderProps from "./BaseLoaderProps";
import type { FontFamily } from "../../types";

export default interface LoaderProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseLoaderProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
