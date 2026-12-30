"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseFooterProps from "./BaseFooterProps";
import classNames from "./Footer.module.scss";
import type FooterProps from "./FooterProps";

export default function Footer<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseFooterProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = FooterProps<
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

  const assignedClassNames: string[] = [classNames["footer"]];

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-footer-color-fore"]: `var(--minolith-color-${colorName}-footer-fore)`,
        ["--minolith-footer-color-back"]: `var(--minolith-color-${colorName}-footer-back)`,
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
    <footer
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
