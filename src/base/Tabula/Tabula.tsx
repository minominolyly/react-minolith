"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import type BaseTabulaProps from "./BaseTabulaProps";
import classNames from "./Tabula.module.scss";
import type TabulaProps from "./TabulaProps";

export default function Tabula<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseTabulaProps<BaseComponentColorNameType> =
    TabulaProps<BaseComponentColorNameType>,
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
    colorScheme: _colorScheme,
    ...assignedProps
  } = props;

  const assignedClassNames = [classNames["tabula"]];
  const utilityClassNames =
    classNameUtility.getUtilityClassNames<BaseComponentColorNameType>(props);
  if (utilityClassNames) {
    assignedClassNames.push(...utilityClassNames);
  }
  if (props.className) {
    assignedClassNames.push(props.className);
  }

  const colorScheme = props.colorScheme
    ? {
        colorScheme: props.colorScheme,
      }
    : undefined;

  const css = emotionStyleUtility.getEmotionCss<BaseComponentColorNameType>(
    props,
    colorScheme,
  );

  return props.as ? (
    <props.as
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  ) : (
    <div
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  );
}
