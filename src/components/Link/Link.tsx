"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseLinkProps from "./BaseLinkProps";
import classNames from "./Link.module.scss";
import type LinkProps from "./LinkProps";

export default function Link<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseLinkProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = LinkProps<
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

  const assignedClassNames: string[] = [classNames["link"]];

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-link-color-fore"]: `var(--minolith-color-${colorName}-link-fore, var(--minolith-color-${colorName}-fore))`,
        ["--minolith-link-color-visited-fore"]: `var(--minolith-color-${colorName}-link-visited-fore, var(--minolith-color-${colorName}-visited-fore))`,
        // ["--minolith-link-disabled-color-fore"]: `var(--minolith-color-${colorName}-link-disabled-fore)`,
        ["--minolith-link-color-selection-fore"]: `var(--minolith-color-${colorName}-link-selection-fore, var(--minolith-color-${colorName}-selection-fore))`,
        ["--minolith-link-color-selection-back"]: `var(--minolith-color-${colorName}-link-selection-back, var(--minolith-color-${colorName}-selection-back))`,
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
    <a {...assignedProps} className={assignedClassName} css={css} />
  );
}
