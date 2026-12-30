import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseDefinitionProps from "./BaseDefinitionProps";
import type { FontFamily } from "../../types";

export default interface DefinitionProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLElement>,
    HTMLAttributes<HTMLElement>,
    BaseDefinitionProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
