"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseHeaderProps from "./BaseHeaderProps";
import classNames from "./Header.module.scss";
import type HeaderProps from "./HeaderProps";

export default function Header<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseHeaderProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = HeaderProps<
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
    isSticky: isSticky,
    isFixed: isFixed,
    backdropFilter: backdropFilter,
    zIndexIsFixed: zIndexIsFixed,
    zIndexIsSticky: zIndexIsSticky,
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames["header"]];
  if (props.isSticky) {
    assignedClassNames.push(classNames[`is-sticky`]);
  }
  if (props.isFixed) {
    assignedClassNames.push(classNames[`is-fixed`]);
  }

  const baseConfigCss: Interpolation<Theme> = {
    ["--minolith-header-backdrop-filter"]: backdropFilter,
    ["--minolith-header-z-index-is-sticky"]: zIndexIsFixed,
    ["--minolith-header-z-index-is-fixed"]: zIndexIsSticky,
  };

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-header-color-fore"]: `var(--minolith-color-${colorName}-header-fore, var(--minolith-color-${colorName}-fore))`,
        ["--minolith-header-color-back"]: `var(--minolith-color-${colorName}-header-back, var(--minolith-color-${colorName}-back))`,
        ["--minolith-header-color-shadow"]: `var(--minolith-color-${colorName}-header-shadow, var(--minolith-color-${colorName}-shadow))`,
      }
    : undefined;

  const optionalCss = {
    ...baseConfigCss,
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
    <header
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
