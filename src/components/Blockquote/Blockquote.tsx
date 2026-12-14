"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import type BaseBlockquoteProps from "./BaseBlockquoteProps";
import classNames from "./Blockquote.module.scss";
import type BlockquoteProps from "./BlockquoteProps";

export default function Blockquote<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseBlockquoteProps<BaseComponentColorNameType> =
    BlockquoteProps<BaseComponentColorNameType>,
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
    isItalic: isItalic,
    hasQuote: hasQuote,
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames["blockquote"]];

  if (props.isItalic) {
    assignedClassNames.push(classNames[`is-italic`]);
  }

  if (props.hasQuote) {
    if (typeof props.hasQuote === "boolean") {
      if (props.hasQuote) {
        assignedClassNames.push(classNames[`has-quote`]);
      }
    } else {
      if (props.hasQuote.before) {
        assignedClassNames.push(classNames[`has-quote-before`]);
      }

      if (props.hasQuote.after) {
        assignedClassNames.push(classNames[`has-quote-after`]);
      }
    }
  }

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
        ["--minolith-blockquote-color-fore"]: `var(--minolith-color-${props.colorName}-blockquote-fore)`,
        ["--minolith-blockquote-color-back"]: `var(--minolith-color-${props.colorName}-blockquote-back)`,
        ["--minolith-blockquote-color-border"]: `var(--minolith-color-${props.colorName}-blockquote-border)`,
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
    <blockquote
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  );
}
