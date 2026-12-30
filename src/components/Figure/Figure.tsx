"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import classNames from "./Figure.module.scss";
import type FigureProps from "./FigureProps";
import type BaseFigureProps from "./BaseFigureProps";

export default function Figure<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseFigureProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = FigureProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  >,
>(props: PropsType): ReactElement {
  const {
    fore: fore,
    back: back,
    highlighter: highlighter,
    border: border,
    positioning: positioning,
    sizing: sizing,
    spacing: spacing,
    className: className,
    css: _css,
    as: _as,
    colorName: colorName,
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames["figure"]];

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-figure-color-fore"]: `var(--minolith-color-${colorName}-figure-fore)`,
        ["--minolith-figure-color-back"]: `var(--minolith-color-${colorName}-figure-back)`,
        ["--minolith-figure-color-border"]: `var(--minolith-color-${colorName}-figure-border)`,
        ["--minolith-figure-color-selection-fore"]: `var(--minolith-color-${colorName}-figure-selection-fore)`,
        ["--minolith-figure-color-selection-back"]: `var(--minolith-color-${colorName}-figure-selection-back)`,
        ["--minolith-figure-content-color-fore"]: `var(--minolith-color-${colorName}-figure-content-fore)`,
        ["--minolith-figure-content-color-back"]: `var(--minolith-color-${colorName}-figure-content-back)`,
        ["--minolith-figure-content-color-border"]: `var(--minolith-color-${colorName}-figure-content-border)`,
        ["--minolith-figure-content-color-selection-fore"]: `var(--minolith-color-${colorName}-figure-content-selection-fore)`,
        ["--minolith-figure-content-color-selection-back"]: `var(--minolith-color-${colorName}-figure-content-selection-back)`,
        ["--minolith-figure-caption-color-fore"]: `var(--minolith-color-${colorName}-figure-caption-fore)`,
        ["--minolith-figure-caption-color-back"]: `var(--minolith-color-${colorName}-figure-caption-back)`,
        ["--minolith-figure-caption-color-border"]: `var(--minolith-color-${colorName}-figure-caption-border)`,
        ["--minolith-figure-caption-color-selection-fore"]: `var(--minolith-color-${colorName}-figure-caption-selection-fore)`,
        ["--minolith-figure-caption-color-selection-back"]: `var(--minolith-color-${colorName}-figure-caption-selection-back)`,
      }
    : undefined;

  const optionalCss = {
    ...colorNameCss,
  };

  const { className: assignedClassName, css } =
    baseComponentUtility.getBaseComponentProps<
      BaseComponentColorNameType,
      BaseComponentFontFamilyType
    >(
      props,
      assignedClassNames,
      classNames,
      optionalCss,
    );

  return props.as ? (
    <props.as
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  ) : (
    <figure
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
