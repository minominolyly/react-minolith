"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import type BaseFooterProps from "./BaseFooterProps";
import classNames from "./Footer.module.scss";
import type FooterProps from "./FooterProps";

export default function Footer<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseFooterProps<BaseComponentColorNameType> =
    FooterProps<BaseComponentColorNameType>,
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

  const assignedClassNames: string[] = [classNames["footer"]];

  const utilityClassNames =
    classNameUtility.getUtilityClassNames<BaseComponentColorNameType>(props);
  if (utilityClassNames) {
    assignedClassNames.push(...utilityClassNames);
  }
  if (props.className) {
    assignedClassNames.push(props.className);
  }

  const colorNameCss: Interpolation<Theme> = props.colorName
    ? {
        ["--minolith-footer-color-fore"]: `var(--minolith-color-${props.colorName}-footer-fore)`,
        ["--minolith-footer-color-back"]: `var(--minolith-color-${props.colorName}-footer-back)`,
      }
    : undefined;

  const optionalCss = {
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
    <footer
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  );
}
