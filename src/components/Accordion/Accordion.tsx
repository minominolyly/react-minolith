"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import classNames from "./Accordion.module.scss";
import type AccordionProps from "./AccordionProps";
import type BaseAccordionProps from "./BaseAccordionProps";

export default function Accordion<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseAccordionProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = AccordionProps<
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

  const assignedClassNames = [classNames["accordion"]];

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-accordion-color-fore"]: `var(--minolith-color-${colorName}-accordion-fore)`,
        ["--minolith-accordion-color-back"]: `var(--minolith-color-${colorName}-accordion-back)`,
        ["--minolith-accordion-color-border"]: `var(--minolith-color-${colorName}-accordion-border)`,
        ["--minolith-accordion-summary-color-fore"]: `var(--minolith-color-${colorName}-accordion-summary-fore)`,
        ["--minolith-accordion-summary-color-back"]: `var(--minolith-color-${colorName}-accordion-summary-back)`,
        ["--minolith-accordion-summary-color-border"]: `var(--minolith-color-${colorName}-accordion-summary-border)`,
        ["--minolith-accordion-details-color-fore"]: `var(--minolith-color-${colorName}-accordion-details-fore)`,
        ["--minolith-accordion-details-color-back"]: `var(--minolith-color-${colorName}-accordion-details-back)`,
        ["--minolith-accordion-details-color-border"]: `var(--minolith-color-${colorName}-accordion-details-border)`,
        ["--minolith-accordion-summary-color-focus-back"]: `var(--minolith-color-${colorName}-accordion-summary-focus-back)`,
        ["--minolith-accordion-summary-color-focus-border"]: `var(--minolith-color-${colorName}-accordion-summary-focus-border)`,
        ["--minolith-accordion-summary-color-hover-back"]: `var(--minolith-color-${colorName}-accordion-summary-hover-back)`,
        ["--minolith-accordion-summary-color-hover-border"]: `var(--minolith-color-${colorName}-accordion-summary-hover-border)`,
        ["--minolith-accordion-summary-color-active-back"]: `var(--minolith-color-${colorName}-accordion-summary-active-back)`,
        ["--minolith-accordion-summary-color-active-border"]: `var(--minolith-color-${colorName}-accordion-summary-active-border)`,
        ["--minolith-accordion-summary-color-disabled-back"]: `var(--minolith-color-${colorName}-accordion-summary-disabled-back)`,
        ["--minolith-accordion-summary-color-disabled-border"]: `var(--minolith-color-${colorName}-accordion-summary-active-border)`,
      }
    : undefined;

  const { className: assignedClassName, css } =
    baseComponentUtility.getBaseComponentProps<
      BaseComponentColorNameType,
      BaseComponentFontFamilyType
    >(
      props,
      assignedClassNames,
      classNames,
      colorNameCss,
    );

  return props.as ? (
    <props.as
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  ) : (
    <details
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
