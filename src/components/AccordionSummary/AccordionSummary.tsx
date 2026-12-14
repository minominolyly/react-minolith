"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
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
    ...assignedProps
  } = props;

  const assignedClassNames = [classNames["accordion-summary"]];

  const utilityClassNames = classNameUtility.getUtilityClassNames<BaseComponentColorNameType>(props);
  if (utilityClassNames) {
    assignedClassNames.push(...utilityClassNames);
  }
  if (props.className) {
    assignedClassNames.push(props.className);
  }

  const css = emotionStyleUtility.getEmotionCss<BaseComponentColorNameType>(props);

  return props.as ? (
    <props.as
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  ) : (
    <summary
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  );
}
