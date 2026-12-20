"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import type BaseHeaderProps from "./BaseHeaderProps";
import classNames from "./Header.module.scss";
import type HeaderProps from "./HeaderProps";

export default function Header<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseHeaderProps<BaseComponentColorNameType> =
    HeaderProps<BaseComponentColorNameType>,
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
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames["header"]];
  if (props.isSticky) {
    assignedClassNames.push(classNames[`is-sticky`]);
  }
  if (props.isFixed) {
    assignedClassNames.push(classNames[`is-fixed`]);
  }

  const utilityClassNames =
    classNameUtility.getUtilityClassNames<BaseComponentColorNameType>(props);
  if (utilityClassNames) {
    assignedClassNames.push(...utilityClassNames);
  }
  if (props.className) {
    assignedClassNames.push(props.className);
  }

  const baseConfigCss: Interpolation<Theme> = {
    ["--minolith-header-backdrop-filter"]: backdropFilter,
    ["--minolith-header-z-index-is-sticky"]: zIndexIsFixed,
    ["--minolith-header-z-index-is-fixed"]: zIndexIsSticky,
  };

  const colorNameCss: Interpolation<Theme> = props.colorName
    ? {
        ["--minolith-header-color-fore"]: `var(--minolith-color-${props.colorName}-header-fore, var(--minolith-color-${props.colorName}-fore))`,
        ["--minolith-header-color-back"]: `var(--minolith-color-${props.colorName}-header-back, var(--minolith-color-${props.colorName}-back))`,
        ["--minolith-header-color-shadow"]: `var(--minolith-color-${props.colorName}-header-shadow, var(--minolith-color-${props.colorName}-shadow))`,
      }
    : undefined;

  const optionalCss = {
    ...baseConfigCss,
    ...colorNameCss,
  };

  const css = emotionStyleUtility.getEmotionCss<BaseComponentColorNameType>(
    props,
    optionalCss,
  );

  return props.as ? (
    <props.as
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  ) : (
    <header
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  );
}
