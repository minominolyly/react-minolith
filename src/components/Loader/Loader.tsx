"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import type BaseLoaderProps from "./BaseLoaderProps";
import classNames from "./Loader.module.scss";
import type LoaderProps from "./LoaderProps";

export default function Loader<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseLoaderProps<BaseComponentColorNameType> =
    LoaderProps<BaseComponentColorNameType>,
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
    size: size,
    ...assignedProps
  } = props;

  const assignedClassNames = [classNames["loader"]];

  if (props.size) {
    assignedClassNames.push(classNames[`is-${props.size}`]);
  }
  const utilityClassNames = classNameUtility.getUtilityClassNames<BaseComponentColorNameType>(props);
  if (utilityClassNames) {
    assignedClassNames.push(...utilityClassNames);
  }
  if (props.className) {
    assignedClassNames.push(props.className);
  }

  const colorNameCss: Interpolation<Theme> = props.colorName
    ? {
        ["--minolith-loader-color-fore"]: `var(--minolith-color-${props.colorName}-loader-fore)`,
      }
    : undefined;

  const optionalCss = {
    ...colorNameCss,
  };

  const css = emotionStyleUtility.getEmotionCss<BaseComponentColorNameType>(props, optionalCss);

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
