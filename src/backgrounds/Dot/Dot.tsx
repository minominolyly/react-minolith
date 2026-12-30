"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseDotProps from "./BaseDotProps";
import classNames from "./Dot.module.scss";
import type DotProps from "./DotProps";

export default function Dot<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseDotProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = DotProps<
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
    dotSize: dotSize,
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames = [classNames["dot"]];

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-dot-color-dot"]: `oklch(from var(--minolith-color-${colorName}-dot-fore) l c h / 0.5)`,
        ["--minolith-dot-color-back"]: `var(--minolith-color-${colorName}-dot-back)`,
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
