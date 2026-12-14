"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import type BaseInputProps from "./BaseInputProps";
import classNames from "./Input.module.scss";
import type InputProps from "./InputProps";

export default function Input<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseInputProps<BaseComponentColorNameType> =
    InputProps<BaseComponentColorNameType>,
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
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames["input"]];

  const utilityClassNames = classNameUtility.getUtilityClassNames<BaseComponentColorNameType>(props);
  if (utilityClassNames) {
    assignedClassNames.push(...utilityClassNames);
  }

  if (props.className) {
    assignedClassNames.push(props.className);
  }

  const colorNameCss: Interpolation<Theme> = props.colorName
    ? {
        ["--minolith-input-color-fore"]: `var(--minolith-color-${props.colorName}-input-fore)`,
        ["--minolith-input-color-back"]: `var(--minolith-color-${props.colorName}-input-back)`,
        ["--minolith-input-color-border"]: `var(--minolith-color-${props.colorName}-input-border)`,
        ["--minolith-input-color-placeholder"]: `var(--minolith-color-${props.colorName}-input-placeholder)`,
        ["--minolith-input-focus-color-back"]: `var(--minolith-color-${props.colorName}-input-focus-back)`,
        ["--minolith-input-focus-color-border"]: `var(--minolith-color-${props.colorName}-input-focus-border)`,
        ["--minolith-input-disabled-color-back"]: `var(--minolith-color-${props.colorName}-input-disabled-back)`,
        ["--minolith-input-disabled-color-border"]: `var(--minolith-color-${props.colorName}-input-disabled-border)`,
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

  const css = emotionStyleUtility.getEmotionCss<BaseComponentColorNameType>(props, optionalCss);

  return props.as ? (
    <props.as
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  ) : (
    <input
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  );
}
