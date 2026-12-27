"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { baseComponentUtility } from "../../utilities";
import classNames from "../Accordion/Accordion.module.scss";
import type AccordionSummaryProps from "./AccordionSummaryProps";
import type BaseAccordionSummaryProps from "./BaseAccordionSummaryProps";

export default function AccordionSummary<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseAccordionSummaryProps<BaseComponentColorNameType> =
    AccordionSummaryProps<BaseComponentColorNameType>,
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

  const assignedClassNames = [classNames["accordion-summary"]];

  const { className: assignedClassName, css } =
    baseComponentUtility.getBaseComponentProps<BaseComponentColorNameType>(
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
    <summary
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
