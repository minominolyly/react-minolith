"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import type BaseGinghamProps from "./BaseGinghamProps";
import classNames from "./Gingham.module.scss";
import type GinghamProps from "./GinghamProps";

export default function Gingham<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseGinghamProps<BaseComponentColorNameType> =
    GinghamProps<BaseComponentColorNameType>,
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
    degree: degree,
    ...assignedProps
  } = props;

  const assignedClassNames = [classNames["gingham"]];

  const colorNameCss: Interpolation<Theme> = props.colorName
    ? {
        ["--minolith-gingham-color-line"]: `oklch(from var(--minolith-color-${props.colorName}-gingham-fore) l c h / 0.5)`,
        ["--minolith-gingham-color-back"]: `var(--minolith-color-${props.colorName}-gingham-back)`,
      }
    : undefined;

  const degreeCss: Interpolation<Theme> = props.degree
    ? {
        ["--minolith-gingham-degree"]: `${props.degree}deg`,
      }
    : undefined;

  const optionalCss = {
    ...colorNameCss,
    ...degreeCss,
  };

  const utilityClassNames =
    classNameUtility.getUtilityClassNames<BaseComponentColorNameType>(props);
  if (utilityClassNames) {
    assignedClassNames.push(...utilityClassNames);
  }
  if (props.className) {
    assignedClassNames.push(props.className);
  }

  const css = emotionStyleUtility.getEmotionCss<BaseComponentColorNameType>(
    props,
    optionalCss,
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
