"use client";

import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseNavAccordionProps from "./BaseNavAccordionProps";
import classNames from "../Nav/Nav.module.scss";
import type NavAccordionProps from "./NavAccordionProps";

export default function NavAccordion<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseNavAccordionProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = NavAccordionProps<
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
    isXSmall: isXSmall,
    isSmallOrLess: isSmallOrLess,
    isSmall: isSmall,
    isSmallOrMore: isSmallOrMore,
    isMediumOrLess: isMediumOrLess,
    isMedium: isMedium,
    isMediumOrMore: isMediumOrMore,
    isLargeOrLess: isLargeOrLess,
    isLarge: isLarge,
    isLargeOrMore: isLargeOrMore,
    isXLarge: isXLarge,
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames["nav-accordion"]];

  if (props.isXSmall) {
    assignedClassNames.push(classNames[`is-xsmall`]);
  }

  if (props.isSmallOrLess) {
    assignedClassNames.push(classNames[`is-small-or-less`]);
  }

  if (props.isSmall) {
    assignedClassNames.push(classNames[`is-small`]);
  }

  if (props.isSmallOrMore) {
    assignedClassNames.push(classNames[`is-small-or-more`]);
  }

  if (props.isMediumOrLess) {
    assignedClassNames.push(classNames[`is-medium-or-less`]);
  }

  if (props.isMedium) {
    assignedClassNames.push(classNames[`is-medium`]);
  }

  if (props.isMediumOrMore) {
    assignedClassNames.push(classNames[`is-medium-or-more`]);
  }

  if (props.isLargeOrLess) {
    assignedClassNames.push(classNames[`is-large-or-less`]);
  }

  if (props.isLarge) {
    assignedClassNames.push(classNames[`is-large`]);
  }

  if (props.isLargeOrMore) {
    assignedClassNames.push(classNames[`is-large-or-more`]);
  }

  if (props.isXLarge) {
    assignedClassNames.push(classNames[`is-xlarge`]);
  }

  const { className: assignedClassName, css } =
    baseComponentUtility.getBaseComponentProps<
      BaseComponentColorNameType,
      BaseComponentFontFamilyType
    >(
      props,
      assignedClassNames,
      classNames,
      undefined,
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
