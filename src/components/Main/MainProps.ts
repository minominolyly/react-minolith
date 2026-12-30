import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseMainProps from "./BaseMainProps";
import type { FontFamily } from "../../types";

export default interface MainProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLElement>,
    HTMLAttributes<HTMLElement>,
    BaseMainProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
