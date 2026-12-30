"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseInputProps from "./BaseInputProps";
import classNames from "./Input.module.scss";
import type InputProps from "./InputProps";

export default function Input<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseInputProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = InputProps<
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

  const borderRadiusCss: Interpolation<Theme> = props.borderRadius
    ? {
        ["--minolith-input-border-radius"]: `var(--minolith-border-radius-${props.borderRadius})`,
      }
    : undefined;

  const borderWidthCss: Interpolation<Theme> = props.borderWidth
    ? {
        ["--minolith-input-border-width"]: `var(--minolith-border-width-${props.borderWidth})`,
      }
    : undefined;

  const optionalCss = {
    ...colorNameCss,
    ...borderRadiusCss,
    ...borderWidthCss,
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
    <input
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
