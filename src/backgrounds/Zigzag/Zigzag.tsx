"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import type BaseZigzagProps from "./BaseZigzagProps";
import classNames from "./Zigzag.module.scss";
import type ZigzagProps from "./ZigzagProps";

export default function Zigzag<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseZigzagProps<BaseComponentColorNameType> =
    ZigzagProps<BaseComponentColorNameType>,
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

  const assignedClassNames = [classNames["zigzag"]];

  const utilityClassNames = classNameUtility.getUtilityClassNames<BaseComponentColorNameType>(props);
  if (utilityClassNames) {
    assignedClassNames.push(...utilityClassNames);
  }
  if (props.className) {
    assignedClassNames.push(props.className);
  }

  const colorNameCss: Interpolation<Theme> = props.colorName
    ? {
        ["--minolith-zigzag-color-line"]: `oklch(from var(--minolith-color-${props.colorName}-zigzag-fore) l c h / 0.5)`,
        ["--minolith-zigzag-color-back"]: `var(--minolith-color-${props.colorName}-zigzag-back)`,
      }
    : undefined;

  const sizeCss = props.size
    ? props.size === "small"
      ? {
          ["--minolith-zigzag-size"]: `0.5rem`,
        }
      : props.size === "large"
        ? {
            ["--minolith-zigzag-size"]: `4rem`,
          }
        : {
            ["--minolith-zigzag-size"]: props.size,
          }
    : undefined;

  const optionalCss = {
    ...colorNameCss,
    ...sizeCss,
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
