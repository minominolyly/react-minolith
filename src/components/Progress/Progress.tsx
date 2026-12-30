"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseProgressProps from "./BaseProgressProps";
import classNames from "./Progress.module.scss";
import type ProgressProps from "./ProgressProps";

export default function Progress<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseProgressProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = ProgressProps<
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

  const assignedClassNames = [classNames["progress"]];

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-progress-color-fore"]: `var(--minolith-color-${colorName}-progress-fore, var(--minolith-color-${colorName}-fore))`,
        ["--minolith-progress-color-back"]: `var(--minolith-color-${colorName}-progress-back, var(--minolith-color-${colorName}-back))`,
        ["--minolith-progress-color-border"]: `var(--minolith-color-${colorName}-progress-border, var(--minolith-color-${colorName}-border))`,
      }
    : undefined;

  const percentageCss: Interpolation<Theme> = {
    ["--minolith-progress-percentage"]: props.percentage,
  };

  const optionalCss = {
    ...colorNameCss,
    ...percentageCss,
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
