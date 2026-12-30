import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseNavStaticProps from "./BaseNavStaticProps";
import type { FontFamily } from "../../types";

export default interface NavStaticProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
>
  extends
    ClassAttributes<HTMLDivElement>,
    HTMLAttributes<HTMLDivElement>,
    BaseNavStaticProps<BaseComponentColorNameType, BaseComponentFontFamilyType> {}
