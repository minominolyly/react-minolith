import type { Interpolation, Theme } from "@emotion/react";
import type { ElementType } from "react";
import type BackProps from "./BackProps";
import type BorderProps from "./BorderProps";
import type ForeProps from "./ForeProps";
import type HighlighterProps from "./HighlighterProps";
import type PositioningProps from "./PositioningProps";
import type SizingProps from "./SizingProps";
import type SpacingProps from "./SpacingProps";
import type { FontFamily } from "../../types";

export default interface BaseComponentProps<
  ColorNameType extends string,
  FontFamilyType extends string = FontFamily,
> {
  fore?: ForeProps<ColorNameType, FontFamilyType> | undefined;
  back?: BackProps<ColorNameType> | undefined;
  highlighter?: HighlighterProps<ColorNameType> | undefined;
  border?: BorderProps<ColorNameType> | undefined;
  positioning?: PositioningProps | undefined;
  sizing?: SizingProps | undefined;
  spacing?: SpacingProps | undefined;

  className?: string | undefined;
  css?: Interpolation<Theme> | undefined;
  as?: ElementType | undefined;
  unstyled?: boolean | undefined;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}
