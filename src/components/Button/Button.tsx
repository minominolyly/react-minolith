"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseButtonProps from "./BaseButtonProps";
import classNames from "./Button.module.scss";
import type ButtonProps from "./ButtonProps";

export default function Button<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseButtonProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = ButtonProps<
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

  const assignedClassNames = [classNames["button"]];

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-button-color-fore"]: `var(--minolith-color-${colorName}-button-fore)`,
        ["--minolith-button-color-back"]: `var(--minolith-color-${colorName}-button-back)`,
        ["--minolith-button-color-border"]: `var(--minolith-color-${colorName}-button-border)`,
        ["--minolith-button-focus-color-fore"]: `var(--minolith-color-${colorName}-button-focus-fore)`,
        ["--minolith-button-focus-color-back"]: `var(--minolith-color-${colorName}-button-focus-back)`,
        ["--minolith-button-focus-color-border"]: `var(--minolith-color-${colorName}-button-focus-border)`,
        ["--minolith-button-hover-color-fore"]: `var(--minolith-color-${colorName}-button-hover-fore)`,
        ["--minolith-button-hover-color-back"]: `var(--minolith-color-${colorName}-button-hover-back)`,
        ["--minolith-button-hover-color-border"]: `var(--minolith-color-${colorName}-button-hover-border)`,
        ["--minolith-button-active-color-fore"]: `var(--minolith-color-${colorName}-button-active-fore)`,
        ["--minolith-button-active-color-back"]: `var(--minolith-color-${colorName}-button-active-back)`,
        ["--minolith-button-active-color-border"]: `var(--minolith-color-${colorName}-button-active-border)`,
        ["--minolith-button-disabled-color-fore"]: `var(--minolith-color-${colorName}-button-disabled-fore)`,
        ["--minolith-button-disabled-color-back"]: `var(--minolith-color-${colorName}-button-disabled-back)`,
        ["--minolith-button-disabled-color-border"]: `var(--minolith-color-${colorName}-button-disabled-border)`,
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
    <button
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
