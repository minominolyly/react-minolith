"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseRhombusProps from "./BaseRhombusProps";
import classNames from "./Rhombus.module.scss";
import type RhombusProps from "./RhombusProps";

export default function Rhombus<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseRhombusProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = RhombusProps<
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

  const assignedClassNames = [classNames["rhombus"]];

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-rhombus-color-line"]: `oklch(from var(--minolith-color-${colorName}-rhombus-fore) l c h / 0.5)`,
        ["--minolith-rhombus-color-back"]: `var(--minolith-color-${colorName}-rhombus-back)`,
      }
    : undefined;

  const rhombusSizeCss = props.size
    ? props.size === "small"
      ? {
          ["--minolith-rhombus-size"]: `0.5rem`,
        }
      : props.size === "large"
        ? {
            ["--minolith-rhombus-size"]: `2rem`,
          }
        : {
            ["--minolith-rhombus-size"]: props.size,
          }
    : undefined;

  const optionalCss = {
    ...colorNameCss,
    ...rhombusSizeCss,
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
