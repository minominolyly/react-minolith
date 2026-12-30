"use client";

import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import classNames from "../Accordion/Accordion.module.scss";
import type AccordionDetailsProps from "./AccordionDetailsProps";
import type BaseAccordionDetailsProps from "./BaseAccordionDetailsProps";

export default function AccordionDetails<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseAccordionDetailsProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = AccordionDetailsProps<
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
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames = [classNames["accordion-details"]];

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
