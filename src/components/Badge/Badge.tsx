"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import classNames from "./Badge.module.scss";
import type BadgeProps from "./BadgeProps";
import type BaseBadgeProps from "./BaseBadgeProps";

export default function Badge<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseBadgeProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = BadgeProps<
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
    isSmall: isSmall,
    isClickable: isClickable,
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames = [classNames["badge"]];

  if (props.isSmall) {
    assignedClassNames.push(classNames[`is-small`]);
  }

  if (props.isClickable) {
    assignedClassNames.push(classNames[`is-clickable`]);
  }

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-badge-color-fore"]: `var(--minolith-color-${colorName}-badge-fore)`,
        ["--minolith-badge-color-back"]: `var(--minolith-color-${colorName}-badge-back)`,
        ["--minolith-badge-color-border"]: `var(--minolith-color-${colorName}-badge-border)`,
        ["--minolith-badge-color-focus-fore"]: `var(--minolith-color-${colorName}-badge-focus-fore)`,
        ["--minolith-badge-color-focus-back"]: `var(--minolith-color-${colorName}-badge-focus-back)`,
        ["--minolith-badge-color-focus-border"]: `var(--minolith-color-${colorName}-badge-focus-border)`,
        ["--minolith-badge-color-hover-fore"]: `var(--minolith-color-${colorName}-badge-hover-fore)`,
        ["--minolith-badge-color-hover-back"]: `var(--minolith-color-${colorName}-badge-hover-back)`,
        ["--minolith-badge-color-hover-border"]: `var(--minolith-color-${colorName}-badge-hover-border)`,
        ["--minolith-badge-color-active-fore"]: `var(--minolith-color-${colorName}-badge-active-fore)`,
        ["--minolith-badge-color-active-back"]: `var(--minolith-color-${colorName}-badge-active-back)`,
        ["--minolith-badge-color-active-border"]: `var(--minolith-color-${colorName}-badge-active-border)`,
        ["--minolith-badge-color-disabled-fore"]: `var(--minolith-color-${colorName}-badge-disabled-fore)`,
        ["--minolith-badge-color-disabled-back"]: `var(--minolith-color-${colorName}-badge-disabled-back)`,
        ["--minolith-badge-color-disabled-border"]: `var(--minolith-color-${colorName}-badge-disabled-border)`,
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
    <span
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
