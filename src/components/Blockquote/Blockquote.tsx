"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseBlockquoteProps from "./BaseBlockquoteProps";
import classNames from "./Blockquote.module.scss";
import type BlockquoteProps from "./BlockquoteProps";

export default function Blockquote<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseBlockquoteProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = BlockquoteProps<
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
    isItalic: isItalic,
    hasQuote: hasQuote,
    unstyled: _unstyled,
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

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-blockquote-color-fore"]: `var(--minolith-color-${colorName}-blockquote-fore)`,
        ["--minolith-blockquote-color-back"]: `var(--minolith-color-${colorName}-blockquote-back)`,
        ["--minolith-blockquote-color-border"]: `var(--minolith-color-${colorName}-blockquote-border)`,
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
    <blockquote
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
