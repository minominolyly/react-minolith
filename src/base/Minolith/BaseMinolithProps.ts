import type { BaseTabulaProps } from "../Tabula";
import type { FontFamily } from "../../types";

export default interface BaseMinolithProps<
  BaseComponentColorNameType extends string,
  BaseComponentFontFamilyType extends string = FontFamily,
> extends
    BaseTabulaProps<
      BaseComponentColorNameType,
      BaseComponentFontFamilyType
    > {}
