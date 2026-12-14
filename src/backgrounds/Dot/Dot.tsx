"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import type BaseDotProps from "./BaseDotProps";
import classNames from "./Dot.module.scss";
import type DotProps from "./DotProps";

export default function Dot<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseDotProps<BaseComponentColorNameType> =
    DotProps<BaseComponentColorNameType>,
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
    dotSize: dotSize,
    ...assignedProps
  } = props;

  const assignedClassNames = [classNames["dot"]];

  const utilityClassNames =
    classNameUtility.getUtilityClassNames<BaseComponentColorNameType>(props);
  if (utilityClassNames) {
    assignedClassNames.push(...utilityClassNames);
  }
  if (props.className) {
    assignedClassNames.push(props.className);
  }

  const colorNameCss: Interpolation<Theme> = props.colorName
    ? {
        ["--minolith-dot-color-dot"]: `oklch(from var(--minolith-color-${props.colorName}-dot-fore) l c h / 0.5)`,
        ["--minolith-dot-color-back"]: `var(--minolith-color-${props.colorName}-dot-back)`,
      }
    : undefined;

  const dotSizeCss = props.dotSize
    ? props.dotSize === "coin"
      ? {
          ["--minolith-dot-size"]: `30%`,
        }
      : props.dotSize === "polka"
        ? {
            ["--minolith-dot-size"]: `20%`,
          }
        : props.dotSize === "pin"
          ? {
              ["--minolith-dot-size"]: `10%`,
            }
          : undefined
    : undefined;

  const optionalCss = {
    ...colorNameCss,
    ...dotSizeCss,
  };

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
