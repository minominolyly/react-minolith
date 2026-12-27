"use client";

import { type ReactElement } from "react";
import type { ColorName } from "../../types";
import { baseComponentUtility } from "../../utilities";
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
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames["figure-caption"]];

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
    <figcaption
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
