"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseNavProps from "./BaseNavProps";
import classNames from "./Nav.module.scss";
import type NavProps from "./NavProps";

export default function Nav<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseNavProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = NavProps<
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

  const assignedClassNames: string[] = [classNames["nav"]];

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-nav-color-fore"]: `var(--minolith-color-${colorName}-nav-fore, var(--minolith-color-${colorName}-fore))`,
        ["--minolith-nav-color-back"]: `var(--minolith-color-${colorName}-nav-back, var(--minolith-color-${colorName}-back))`,
        ["--minolith-nav-color-border"]: `var(--minolith-color-${colorName}-nav-border, var(--minolith-color-${colorName}-border))`,
        ["--minolith-nav-menu-item-color-fore"]: `var(--minolith-color-${colorName}-nav-menu-item-fore, var(--minolith-color-${colorName}-fore))`,
        ["--minolith-nav-menu-item-color-shadow"]: `var(--minolith-color-${colorName}-nav-menu-item-shadow, var(--minolith-color-${colorName}-shadow))`,
        ["--minolith-nav-menu-item-color-focus-fore"]: `var(--minolith-color-${colorName}-nav-menu-item-focus-fore, var(--minolith-color-${colorName}-focus-fore))`,
        ["--minolith-nav-menu-item-color-focus-shadow"]: `var(--minolith-color-${colorName}-nav-menu-item-focus-shadow, var(--minolith-color-${colorName}-focus-shadow))`,
        ["--minolith-nav-menu-item-color-hover-fore"]: `var(--minolith-color-${colorName}-nav-menu-item-hover-fore, var(--minolith-color-${colorName}-hover-fore))`,
        ["--minolith-nav-menu-item-color-hover-shadow"]: `var(--minolith-color-${colorName}-nav-menu-item-hover-shadow, var(--minolith-color-${colorName}-hover-shadow))`,
        ["--minolith-nav-menu-item-color-active-fore"]: `var(--minolith-color-${colorName}-nav-menu-item-active-fore, var(--minolith-color-${colorName}-active-fore))`,
        ["--minolith-nav-menu-item-color-active-shadow"]: `var(--minolith-color-${colorName}-nav-menu-item-active-shadow, var(--minolith-color-${colorName}-active-shadow))`,
        ["--minolith-nav-menu-item-color-disabled-fore"]: `var(--minolith-color-${colorName}-nav-menu-item-disabled-fore, var(--minolith-color-${colorName}-disabled-fore))`,
        ["--minolith-nav-menu-item-color-disabled-shadow"]: `var(--minolith-color-${colorName}-nav-menu-item-disabled-shadow, var(--minolith-color-${colorName}-disabled-shadow))`,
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
    <nav
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
