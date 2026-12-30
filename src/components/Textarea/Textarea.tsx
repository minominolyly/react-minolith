"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseTextareaProps from "./BaseTextareaProps";
import classNames from "./Textarea.module.scss";
import type TextareaProps from "./TextareaProps";

export default function Textarea<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseTextareaProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = TextareaProps<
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

  const assignedClassNames: string[] = [classNames["input"]];

  if (colorName) {
    assignedClassNames.push(classNames[`is-${colorName}`]);
  }

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-input-color-fore"]: `var(--minolith-color-${colorName}-input-fore)`,
        ["--minolith-input-color-back"]: `var(--minolith-color-${colorName}-input-back)`,
        ["--minolith-input-color-border"]: `var(--minolith-color-${colorName}-input-border)`,
        ["--minolith-input-color-placeholder"]: `var(--minolith-color-${colorName}-input-placeholder)`,
        ["--minolith-input-focus-color-back"]: `var(--minolith-color-${colorName}-input-focus-back)`,
        ["--minolith-input-focus-color-border"]: `var(--minolith-color-${colorName}-input-focus-border)`,
        ["--minolith-input-disabled-color-back"]: `var(--minolith-color-${colorName}-input-disabled-back)`,
        ["--minolith-input-disabled-color-border"]: `var(--minolith-color-${colorName}-input-disabled-border)`,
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

  return (
    <textarea
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
