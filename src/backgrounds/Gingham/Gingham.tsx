"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { baseComponentUtility } from "../../utilities";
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
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames = [classNames["gingham"]];

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-gingham-color-line"]: `oklch(from var(--minolith-color-${colorName}-gingham-fore) l c h / 0.5)`,
        ["--minolith-gingham-color-back"]: `var(--minolith-color-${colorName}-gingham-back)`,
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

  const { className: assignedClassName, css } =
    baseComponentUtility.getBaseComponentProps<BaseComponentColorNameType>(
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
    <div
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
