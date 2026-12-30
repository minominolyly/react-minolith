"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseHamburgerProps from "./BaseHamburgerProps";
import classNames from "./Hamburger.module.scss";
import type HamburgerProps from "./HamburgerProps";

export default function Hamburger<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseHamburgerProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = HamburgerProps<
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
    isActive: isActive,
    crownInner: crownInner,
    heelInner: heelInner,
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames = [classNames["hamburger"]];

  if (props.isActive) {
    assignedClassNames.push(classNames["is-active"]);
  }

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-hamburger-color-fore"]: `var(--minolith-color-${colorName}-hamburger-fore)`,
        ["--minolith-hamburger-line-color-back"]: `var(--minolith-color-${colorName}-hamburger-line-back, var(--minolith-color-${colorName}-border))`,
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
      role="button"
      className={assignedClassName}
      css={css}
    >
      <span className={classNames["crown"]}>{props.crownInner}</span>
      <span className={classNames["upperpatty"]} aria-hidden="true"></span>
      <span className={classNames["club"]} aria-hidden="true"></span>
      <span className={classNames["lowerpatty"]} aria-hidden="true"></span>
      <span className={classNames["heel"]}>{props.heelInner}</span>
    </props.as>
  ) : (
    <button
      {...assignedProps}
      role="button"
      className={assignedClassName}
      css={css}
    >
      <span className={classNames["crown"]}>{props.crownInner}</span>
      <span className={classNames["upperpatty"]} aria-hidden="true"></span>
      <span className={classNames["club"]} aria-hidden="true"></span>
      <span className={classNames["lowerpatty"]} aria-hidden="true"></span>
      <span className={classNames["heel"]}>{props.heelInner}</span>
    </button>
  );
}
