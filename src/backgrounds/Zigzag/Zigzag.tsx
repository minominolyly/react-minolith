"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseZigzagProps from "./BaseZigzagProps";
import classNames from "./Zigzag.module.scss";
import type ZigzagProps from "./ZigzagProps";

export default function Zigzag<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseZigzagProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = ZigzagProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  >,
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
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames = [classNames["zigzag"]];

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-zigzag-color-line"]: `oklch(from var(--minolith-color-${colorName}-zigzag-fore) l c h / 0.5)`,
        ["--minolith-zigzag-color-back"]: `var(--minolith-color-${colorName}-zigzag-back)`,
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

  const { className: assignedClassName, css } =
    baseComponentUtility.getBaseComponentProps<
      BaseComponentColorNameType,
      BaseComponentFontFamilyType
    >(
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
