import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseSampleProps from "./BaseSampleProps";
import type { FontFamily } from "../../types";

export default interface SampleProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLElement>,
    HTMLAttributes<HTMLElement>,
    BaseSampleProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
