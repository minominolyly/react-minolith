"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseCardProps from "./BaseCardProps";
import classNames from "./Card.module.scss";
import type CardProps from "./CardProps";

export default function Card<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseCardProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = CardProps<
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

  const assignedClassNames = [classNames["card"]];

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-card-color-fore"]: `var(--minolith-color-${colorName}-card-fore)`,
        ["--minolith-card-color-back"]: `var(--minolith-color-${colorName}-card-back)`,
        ["--minolith-card-color-border"]: `var(--minolith-color-${colorName}-card-border)`,
        ["--minolith-card-color-shadow"]: `var(--minolith-color-${colorName}-card-shadow)`,
        ["--minolith-card-selection-color-fore"]: `var(--minolith-color-${colorName}-card-selection-fore)`,
        ["--minolith-card-selection-color-back"]: `var(--minolith-color-${colorName}-card-selection-back)`,
        ["--minolith-card-header-color-fore"]: `var(--minolith-color-${colorName}-card-header-fore)`,
        ["--minolith-card-header-color-back"]: `var(--minolith-color-${colorName}-card-header-back)`,
        ["--minolith-card-header-color-border"]: `var(--minolith-color-${colorName}-card-header-border)`,
        ["--minolith-card-body-color-fore"]: `var(--minolith-color-${colorName}-card-body-fore)`,
        ["--minolith-card-body-color-back"]: `var(--minolith-color-${colorName}-card-body-back)`,
        ["--minolith-card-body-color-border"]: `var(--minolith-color-${colorName}-card-body-border)`,
        ["--minolith-card-footer-color-fore"]: `var(--minolith-color-${colorName}-card-footer-fore)`,
        ["--minolith-card-footer-color-back"]: `var(--minolith-color-${colorName}-card-footer-back)`,
        ["--minolith-card-footer-color-border"]: `var(--minolith-color-${colorName}-card-footer-border)`,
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
    <div
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
