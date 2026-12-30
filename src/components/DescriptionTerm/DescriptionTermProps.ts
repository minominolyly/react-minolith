import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseDescriptionTermProps from "./BaseDescriptionTermProps";
import type { FontFamily } from "../../types";

export default interface DescriptionTermProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends
    ClassAttributes<HTMLElement>,
    HTMLAttributes<HTMLElement>,
    BaseDescriptionTermProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
