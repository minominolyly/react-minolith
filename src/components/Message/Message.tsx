"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import classNames from "./Message.module.scss";
import type MessageProps from "./MessageProps";
import type BaseMessageProps from "./BaseMessageProps";

export default function Message<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseMessageProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = MessageProps<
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

  const assignedClassNames: string[] = [classNames["message"]];

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-message-color-fore"]: `var(--minolith-color-${colorName}-message-fore)`,
        ["--minolith-message-color-back"]: `var(--minolith-color-${colorName}-message-back)`,
        ["--minolith-message-color-border"]: `var(--minolith-color-${colorName}-message-border)`,
        ["--minolith-message-color-selection-fore"]: `var(--minolith-color-${colorName}-message-selection-fore)`,
        ["--minolith-message-color-selection-back"]: `var(--minolith-color-${colorName}-message-selection-back)`,
        ["--minolith-message-header-color-fore"]: `var(--minolith-color-${colorName}-message-header-fore)`,
        ["--minolith-message-header-color-back"]: `var(--minolith-color-${colorName}-message-header-back)`,
        ["--minolith-message-header-color-border"]: `var(--minolith-color-${colorName}-message-header-border)`,
        ["--minolith-message-body-color-fore"]: `var(--minolith-color-${colorName}-message-body-fore)`,
        ["--minolith-message-body-color-back"]: `var(--minolith-color-${colorName}-message-body-back)`,
        ["--minolith-message-body-color-border"]: `var(--minolith-color-${colorName}-message-body-border)`,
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
    <div
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
