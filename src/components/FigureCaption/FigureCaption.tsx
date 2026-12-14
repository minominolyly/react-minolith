"use client";

import { type ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import type BaseFigureCaptionProps from "./BaseFigureCaptionProps";
import classNames from "../Figure/Figure.module.scss";
import type FigureCaptionProps from "./FigureCaptionProps";

export default function FigureCaption<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseFigureCaptionProps<BaseComponentColorNameType> =
    FigureCaptionProps<BaseComponentColorNameType>,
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

  const assignedClassNames: string[] = [classNames["figure-caption"]];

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
    <figcaption
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  );
}
