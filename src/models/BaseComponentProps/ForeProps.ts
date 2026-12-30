import type { Property } from "csstype";
import type { ColorProps, FontSize, FontWeight } from "../../types";
import type FontProps from "./FontProps";

export default interface ForeProps<
  ColorNameType extends string,
  FontFamilyType extends string,
> {
  color?: ColorProps<ColorNameType>;
  font?: FontProps<FontFamilyType>;
  textTransform?: Property.TextTransform;
  /** @deprecated */
  fontSize?: FontSize;
  /** @deprecated */
  fontStyle?: Property.FontStyle;
  /** @deprecated */
  fontWeight?: FontWeight;
}
