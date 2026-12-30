import type { Property } from "csstype";
import type { FontSize, FontWeight } from "../../types";

export default interface FontProps<FontFamilyType extends string> {
  size?: FontSize;
  style?: Property.FontStyle;
  weight?: FontWeight;
  family?: FontFamilyType;
}
