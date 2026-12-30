import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseDescriptionDetailsProps from "./BaseDescriptionDetailsProps";
import type { FontFamily } from "../../types";

export default interface DescriptionDetailsProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLElement>,
    HTMLAttributes<HTMLElement>,
    BaseDescriptionDetailsProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
